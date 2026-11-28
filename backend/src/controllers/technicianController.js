import { Booking } from '../models/Booking.js';
import { formatArabicTime } from './bookingController.js';

const NEXT_TECH_STATUS = {
  assigned: 'on_the_way',
  on_the_way: 'in_progress',
  in_progress: 'completed',
};

export async function getAssignedVisits(req, res, next) {
  try {
    const visits = await Booking.find({ technician: req.user._id })
      .populate('customer', 'name phone')
      .sort({ createdAt: -1 })
      .lean();

    return res.json({ visits });
  } catch (err) {
    next(err);
  }
}

export async function updateVisitStatus(req, res, next) {
  try {
    const { status: requestedStatus } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'الزيارة غير موجودة' });
    }

    if (!booking.technician || String(booking.technician) !== String(req.user._id)) {
      return res.status(403).json({ message: 'هذه الزيارة غير مسندة إليك' });
    }

    const expectedNext = NEXT_TECH_STATUS[booking.status];
    if (!expectedNext) {
      return res.status(400).json({ message: 'لا يمكن تحديث حالة هذه الزيارة حالياً' });
    }

    if (requestedStatus && requestedStatus !== expectedNext) {
      return res.status(400).json({
        message: 'يجب تحديث حالة الزيارة بالترتيب الصحيح خطوة بخطوة',
      });
    }

    booking.status = expectedNext;
    booking.stepTimestamps[expectedNext] = formatArabicTime();
    await booking.save();

    const populated = await Booking.findById(booking._id)
      .populate('customer', 'name phone')
      .populate('technician', 'name phone specialty rating');

    return res.json({ visit: populated });
  } catch (err) {
    next(err);
  }
}
