import mongoose from 'mongoose';
import { Booking } from '../models/Booking.js';
import { Service } from '../models/Service.js';
import { Review } from '../models/Review.js';
import { User } from '../models/User.js';

const PROMO_DISCOUNTS = {
  FIX15: 100,
  WELCOME50: 50,
};

export function formatArabicTime() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const period = hours >= 12 ? 'م' : 'ص';
  const hour12 = String(hours % 12 || 12).padStart(2, '0');
  return `${hour12}:${minutes} ${period}`;
}

export async function createBooking(req, res, next) {
  try {
    const { services, date, timeSlot, address, phone, note, paymentMethod, promoCode } = req.body;

    if (!Array.isArray(services) || services.length === 0) {
      return res.status(400).json({ message: 'يرجى اختيار خدمة واحدة على الأقل' });
    }
    if (!date?.trim() || !timeSlot?.trim() || !address?.trim() || !phone?.trim()) {
      return res.status(400).json({ message: 'يرجى استكمال التاريخ والفترة الزمنية والعنوان ورقم الهاتف' });
    }

    const serviceIds = services.map((item) => item.serviceId).filter(Boolean);
    const dbServices = await Service.find({
      _id: { $in: serviceIds },
      available: true,
    });

    const serviceMap = new Map(dbServices.map((s) => [String(s._id), s]));
    const normalizedItems = [];
    let subtotal = 0;

    for (const item of services) {
      const dbService = serviceMap.get(String(item.serviceId));
      if (!dbService) {
        return res.status(400).json({ message: 'إحدى الخدمات المختارة غير متاحة حالياً' });
      }
      const quantity = Math.max(1, parseInt(item.quantity, 10) || 1);
      subtotal += dbService.price * quantity;
      normalizedItems.push({
        service: dbService._id,
        name: dbService.name,
        price: dbService.price,
        quantity,
      });
    }

    const normalizedPromo = promoCode ? String(promoCode).trim().toUpperCase() : '';
    const discount = PROMO_DISCOUNTS[normalizedPromo]
      ? Math.min(PROMO_DISCOUNTS[normalizedPromo], subtotal)
      : 0;
    const total = Math.max(0, subtotal - discount);

    const booking = await Booking.create({
      customer: req.user._id,
      services: normalizedItems,
      date: date.trim(),
      timeSlot: timeSlot.trim(),
      address: address.trim(),
      phone: phone.trim(),
      note: note ? String(note).trim() : '',
      total,
      paymentMethod: paymentMethod === 'card' ? 'card' : 'cash',
      status: 'pending',
      stepTimestamps: {
        pending: formatArabicTime(),
      },
    });

    const populated = await Booking.findById(booking._id)
      .populate('customer', 'name email phone')
      .populate('technician', 'name phone specialty rating');

    return res.status(201).json({ booking: populated });
  } catch (err) {
    next(err);
  }
}

export async function getMyBookings(req, res, next) {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('technician', 'name phone specialty rating')
      .sort({ createdAt: -1 })
      .lean();

    const bookingIds = bookings.map((b) => b._id);
    const reviews = await Review.find({ booking: { $in: bookingIds } }).lean();
    const reviewMap = new Map(reviews.map((r) => [String(r.booking), r]));

    const result = bookings.map((b) => ({
      ...b,
      review: reviewMap.get(String(b._id)) || null,
    }));

    return res.json({ bookings: result });
  } catch (err) {
    next(err);
  }
}

export async function getBookingById(req, res, next) {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { orderNumber: id.replace(/^#/, '').toUpperCase() };

    const booking = await Booking.findOne(query)
      .populate('customer', 'name email phone')
      .populate('technician', 'name phone specialty rating')
      .lean();

    if (!booking) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }

    const isOwner = String(booking.customer?._id) === String(req.user._id);
    const isAssignedTech = booking.technician && String(booking.technician._id) === String(req.user._id);
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAssignedTech && !isAdmin) {
      return res.status(403).json({ message: 'غير مصرح لك بعرض هذا الطلب' });
    }

    const review = await Review.findOne({ booking: booking._id }).lean();
    return res.json({ booking: { ...booking, review: review || null } });
  } catch (err) {
    next(err);
  }
}

export async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }

    if (String(booking.customer) !== String(req.user._id)) {
      return res.status(403).json({ message: 'غير مصرح لك بإلغاء هذا الطلب' });
    }

    if (!['pending', 'assigned'].includes(booking.status)) {
      return res.status(400).json({ message: 'لا يمكن إلغاء الطلب بعد بدء التنفيذ أو الاكتمال' });
    }

    booking.status = 'cancelled';
    booking.stepTimestamps.cancelled = formatArabicTime();
    await booking.save();

    return res.json({ booking });
  } catch (err) {
    next(err);
  }
}

export async function createReview(req, res, next) {
  try {
    const { stars, comment } = req.body;
    const numStars = Number(stars);

    if (!numStars || numStars < 1 || numStars > 5) {
      return res.status(400).json({ message: 'يرجى اختيار تقييم من 1 إلى 5 نجوم' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }

    if (String(booking.customer) !== String(req.user._id)) {
      return res.status(403).json({ message: 'غير مصرح لك بتقييم هذا الطلب' });
    }

    if (booking.status !== 'completed') {
      return res.status(400).json({ message: 'يمكن تقييم الخدمة فقط بعد اكتمال الطلب' });
    }

    const existing = await Review.findOne({ booking: booking._id });
    if (existing) {
      return res.status(409).json({ message: 'تم تقييم هذا الطلب مسبقاً' });
    }

    const review = await Review.create({
      booking: booking._id,
      customer: req.user._id,
      technician: booking.technician || null,
      stars: numStars,
      comment: comment ? String(comment).trim() : '',
    });

    if (booking.technician) {
      const stats = await Review.aggregate([
        { $match: { technician: booking.technician } },
        { $group: { _id: '$technician', avg: { $avg: '$stars' } } },
      ]);
      if (stats[0]?.avg) {
        await User.findByIdAndUpdate(booking.technician, {
          rating: Math.round(stats[0].avg * 10) / 10,
        });
      }
    }

    return res.status(201).json({ review });
  } catch (err) {
    next(err);
  }
}
