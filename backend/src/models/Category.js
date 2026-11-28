import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'اسم القسم مطلوب'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    badge: {
      type: String,
      default: '',
    },
    badgeTone: {
      type: String,
      enum: ['accent', 'primary', 'emerald', 'amber'],
      default: 'primary',
    },
    icon: {
      type: String,
      default: 'Wrench',
    },
    heroSubtitle: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);
