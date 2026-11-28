import { Booking } from '../models/Booking.js';
import { Category } from '../models/Category.js';
import { Service } from '../models/Service.js';
import { User } from '../models/User.js';
import { formatArabicTime } from './bookingController.js';

export async function getAllBookings(req, res, next) {
  try {
    const { status, q } = req.query;
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (q && String(q).trim()) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [{ orderNumber: regex }, { phone: regex }, { address: regex }];
    }

    const bookings = await Booking.find(filter)
      .populate('customer', 'name email phone')
      .populate('technician', 'name phone specialty rating')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ bookings });
  } catch (err) {
    next(err);
  }
}

export async function assignTechnician(req, res, next) {
  try {
    const { technicianId } = req.body;
    if (!technicianId) {
      return res.status(400).json({ message: 'يرجى اختيار الفني المطلوب تعيينه' });
    }

    const tech = await User.findOne({ _id: technicianId, role: 'technician', isActive: true });
    if (!tech) {
      return res.status(404).json({ message: 'الفني غير موجود أو غير متاح حالياً' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }

    if (['completed', 'cancelled'].includes(booking.status)) {
      return res.status(400).json({ message: 'لا يمكن تعيين فني لطلب مكتمل أو ملغى' });
    }

    booking.technician = tech._id;
    if (booking.status === 'pending') {
      booking.status = 'assigned';
      booking.stepTimestamps.assigned = formatArabicTime();
    }
    await booking.save();

    const populated = await Booking.findById(booking._id)
      .populate('customer', 'name email phone')
      .populate('technician', 'name phone specialty rating');

    return res.json({ booking: populated });
  } catch (err) {
    next(err);
  }
}

export async function getDailyStats(_req, res, next) {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [
      totalBookings,
      todayBookings,
      pendingCount,
      completedCount,
      activeTechnicians,
      revenueAgg,
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ createdAt: { $gte: startOfToday } }),
      Booking.countDocuments({ status: 'pending' }),
      Booking.countDocuments({ status: 'completed' }),
      User.countDocuments({ role: 'technician', isActive: true }),
      Booking.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),
    ]);

    return res.json({
      stats: {
        totalBookings,
        todayBookings,
        pendingCount,
        completedCount,
        activeTechnicians,
        totalRevenue: revenueAgg[0]?.total || 0,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Categories CRUD
export async function createCategory(req, res, next) {
  try {
    const category = await Category.create(req.body);
    return res.status(201).json({ category });
  } catch (err) {
    next(err);
  }
}

export async function updateCategory(req, res, next) {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) return res.status(404).json({ message: 'القسم غير موجود' });
    return res.json({ category });
  } catch (err) {
    next(err);
  }
}

export async function deleteCategory(req, res, next) {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'القسم غير موجود' });
    return res.json({ message: 'تم حذف القسم بنجاح' });
  } catch (err) {
    next(err);
  }
}

// Services CRUD
export async function getAdminServices(_req, res, next) {
  try {
    const services = await Service.find()
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ services });
  } catch (err) {
    next(err);
  }
}

export async function createService(req, res, next) {
  try {
    const service = await Service.create(req.body);
    return res.status(201).json({ service });
  } catch (err) {
    next(err);
  }
}

export async function updateService(req, res, next) {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!service) return res.status(404).json({ message: 'الخدمة غير موجودة' });
    return res.json({ service });
  } catch (err) {
    next(err);
  }
}

export async function deleteService(req, res, next) {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'الخدمة غير موجودة' });
    return res.json({ message: 'تم حذف الخدمة بنجاح' });
  } catch (err) {
    next(err);
  }
}

// Users management
export async function getUsers(req, res, next) {
  try {
    const filter = {};
    if (req.query.role) filter.role = req.query.role;
    const users = await User.find(filter).sort({ createdAt: -1 }).lean();
    return res.json({ users });
  } catch (err) {
    next(err);
  }
}

export async function toggleUserStatus(req, res, next) {
  try {
    if (String(req.params.id) === String(req.user._id)) {
      return res.status(400).json({ message: 'لا يمكنك تعطيل حسابك الشخصي' });
    }
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'المستخدم غير موجود' });

    user.isActive = typeof req.body.isActive === 'boolean' ? req.body.isActive : !user.isActive;
    await user.save();
    return res.json({ user });
  } catch (err) {
    next(err);
  }
}
