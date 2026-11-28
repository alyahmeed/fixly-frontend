import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'القسم مطلوب'],
    },
    subCategory: {
      type: String,
      default: 'عام',
      trim: true,
    },
    subLabel: {
      type: String,
      default: '',
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'اسم الخدمة مطلوب'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'السعر مطلوب'],
      min: 0,
    },
    priceLabel: {
      type: String,
      default: 'السعر النهائي',
    },
    duration: {
      type: String,
      default: '45 دقيقة',
    },
    rating: {
      type: Number,
      default: 4.8,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    badge: {
      type: String,
      default: null,
    },
    badgeTone: {
      type: String,
      default: 'primary',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    available: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Service = mongoose.model('Service', serviceSchema);
