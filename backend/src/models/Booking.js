import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 1041 },
});

const Counter = mongoose.model('Counter', counterSchema);

const bookingServiceItemSchema = new mongoose.Schema(
  {
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
    },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      index: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    technician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    services: {
      type: [bookingServiceItemSchema],
      validate: [(v) => Array.isArray(v) && v.length > 0, 'يجب اختيار خدمة واحدة على الأقل'],
    },
    date: {
      type: String,
      required: [true, 'تاريخ الزيارة مطلوب'],
    },
    timeSlot: {
      type: String,
      required: [true, 'الفترة الزمنية مطلوبة'],
    },
    address: {
      type: String,
      required: [true, 'العنوان مطلوب'],
    },
    phone: {
      type: String,
      required: [true, 'رقم الهاتف مطلوب'],
    },
    note: {
      type: String,
      default: '',
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: ['cash', 'card'],
      default: 'cash',
    },
    status: {
      type: String,
      enum: ['pending', 'assigned', 'on_the_way', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    stepTimestamps: {
      pending: { type: String, default: null },
      assigned: { type: String, default: null },
      on_the_way: { type: String, default: null },
      in_progress: { type: String, default: null },
      completed: { type: String, default: null },
      cancelled: { type: String, default: null },
    },
  },
  { timestamps: true }
);

bookingSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const counter = await Counter.findByIdAndUpdate(
      'bookingOrderNumber',
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.orderNumber = `FIX-${counter.seq}`;
  }
  next();
});

export const Booking = mongoose.model('Booking', bookingSchema);
