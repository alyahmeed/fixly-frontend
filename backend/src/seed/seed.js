import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Category } from '../models/Category.js';
import { Service } from '../models/Service.js';
import { User } from '../models/User.js';

const SEED_CATEGORIES = [
  {
    name: 'تكييف وتبريد',
    slug: 'ac',
    description: 'تنظيف وغسيل، شحن فريون، صيانة أعطال المكيفات سبليت وشباك وكاسيت بأعلى دقة.',
    badge: 'الأكثر طلباً بالصيف',
    badgeTone: 'accent',
    icon: 'Snowflake',
    heroSubtitle: 'نضمن لك هواءً نقياً وبرودة منعشة مع أمهر الفنيين المعتمدين وقطع غيار أصلية 100% بضمان 30 يوماً.',
  },
  {
    name: 'سباكة وصحية',
    slug: 'plumbing',
    description: 'إصلاح التسريبات المخفية، تركيب خلاطات ومغاسل، تسليك مجاري وفحص دينامو الماء.',
    badge: 'استجابة سريعة',
    badgeTone: 'primary',
    icon: 'Wrench',
    heroSubtitle: 'حلول سباكة متكاملة بدون تكسير وكشف تسريبات بأحدث الأجهزة.',
  },
  {
    name: 'كهرباء وإنارة',
    slug: 'electricity',
    description: 'تركيب سبوت لايت، فحص لوحات التوزيع وتصليح القواطع التالفة والتمديدات المعقدة.',
    badge: 'فنيون معتمدون',
    badgeTone: 'emerald',
    icon: 'Zap',
    heroSubtitle: 'فحص شامل للأحمال الكهربائية ومعالجة التماس الكهربائي بأعلى معايير الأمان.',
  },
  {
    name: 'أجهزة منزلية',
    slug: 'appliances',
    description: 'صيانة الغسالات الأوتوماتيكية، الثلاجات المنزلية، الأفران، وغسالات الصحون باحتراف.',
    badge: 'قطع أصلية',
    badgeTone: 'amber',
    icon: 'Refrigerator',
    heroSubtitle: 'تشخيص دقيق لأعطال الأجهزة المنزلية في منزلك مع قطع غيار أصلية معتمدة.',
  },
];

async function seed() {
  await connectDB();

  await Category.deleteMany({});
  await Service.deleteMany({});
  await User.deleteMany({});

  const createdCategories = await Category.insertMany(SEED_CATEGORIES);
  const catBySlug = Object.fromEntries(createdCategories.map((c) => [c.slug, c._id]));

  const sampleServices = [
    {
      category: catBySlug.ac,
      subCategory: 'غسيل وتنظيف',
      subLabel: 'غسيل مكيفات',
      name: 'غسيل وتنظيف مكيف سبليت عميق',
      description: 'تنظيف الفلاتر ومجرى الصرف بمضخة الضغط العالي مع غطاء حماية الأثاث وتعقيم المبخر.',
      price: 350,
      priceLabel: 'السعر للوحدة',
      duration: '45 دقيقة',
      rating: 4.9,
      reviewsCount: 1200,
      badge: 'الأكثر طلباً',
      badgeTone: 'accent',
      featured: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    },
    {
      category: catBySlug.ac,
      subCategory: 'شحن وفحص فريون',
      subLabel: 'شحن وتبريد',
      name: 'شحن فريون أصلي وفحص التسريب',
      description: 'فحص ضغط غاز الفريون وكشف مواضع التسريب وإعادة التعبئة بغاز أمريكي أصلي بضمان 30 يوم.',
      price: 600,
      priceLabel: 'السعر يبدأ من',
      duration: '60 دقيقة',
      rating: 4.8,
      reviewsCount: 840,
      badge: 'غاز أمريكي معتمد',
      badgeTone: 'primary',
      featured: false,
      available: true,
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    },
    {
      category: catBySlug.ac,
      subCategory: 'إصلاح وتفكيك',
      subLabel: 'صيانة وكشف أعطال',
      name: 'صيانة عطل مفاجئ / المكيف لا يبرد',
      description: 'كشف شامل على الكومبروسور والكابستور واللوحة الإلكترونية وتقديم تقرير دقيق للعميل.',
      price: 250,
      priceLabel: 'رسوم الكشف والتشخيص',
      duration: '40 دقيقة',
      rating: 4.9,
      reviewsCount: 620,
      badge: 'تشخيص فوري',
      badgeTone: 'emerald',
      featured: false,
      available: true,
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80',
    },
    {
      category: catBySlug.plumbing,
      subCategory: 'إصلاح تسريبات',
      subLabel: 'سباكة',
      name: 'إصلاح تسريب مياه وصيانة خلاط',
      description: 'كشف تسريبات المواسير الداخلية وتغيير قلب النحاس والخراطيم التالفة وتثبيت الخلاطات.',
      price: 280,
      priceLabel: 'السعر النهائي',
      duration: '60 دقيقة',
      rating: 4.8,
      reviewsCount: 890,
      badge: 'استجابة سريعة',
      badgeTone: 'primary',
      featured: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80',
    },
    {
      category: catBySlug.electricity,
      subCategory: 'صيانة لوحات',
      subLabel: 'كهرباء',
      name: 'فحص وتصليح لوحة قواطع الكهرباء',
      description: 'معالجة مشكلة التماس الكهربائي، استبدال القاطع الرئيسي، وموازنة الأحمال الكهربائية.',
      price: 320,
      priceLabel: 'السعر النهائي',
      duration: '50 دقيقة',
      rating: 4.9,
      reviewsCount: 640,
      badge: 'فني معتمد',
      badgeTone: 'primary',
      featured: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80',
    },
    {
      category: catBySlug.appliances,
      subCategory: 'ثلاجات',
      subLabel: 'أجهزة منزلية',
      name: 'صيانة ثلاجة منزلية وتعبئة غاز',
      description: 'معالجة ضعف التبريد وفحص مروحة الكمبروسور وشحن غاز التبريد الأصلي R134a.',
      price: 450,
      priceLabel: 'السعر النهائي',
      duration: '60 دقيقة',
      rating: 4.7,
      reviewsCount: 520,
      badge: 'قطع أصلية',
      badgeTone: 'amber',
      featured: true,
      available: true,
      image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80',
    },
  ];

  await Service.insertMany(sampleServices);

  const adminPass = await bcrypt.hash(process.env.SEED_ADMIN_PASSWORD || 'Admin@123', 10);
  const techPass = await bcrypt.hash(process.env.SEED_TECH_PASSWORD || 'Tech@123', 10);

  await User.insertMany([
    {
      name: 'م. أحمد علي',
      email: 'admin@fixly.eg',
      phone: '01000000001',
      passwordHash: adminPass,
      role: 'admin',
      specialty: 'مدير العمليات',
      rating: 5.0,
    },
    {
      name: 'م. كريم محمود',
      email: 'karim@fixly.eg',
      phone: '01098765432',
      passwordHash: techPass,
      role: 'technician',
      specialty: 'فني تكييف وتبريد معتمد',
      rating: 4.9,
    },
    {
      name: 'م. حسن إبراهيم',
      email: 'hassan@fixly.eg',
      phone: '01234567890',
      passwordHash: techPass,
      role: 'technician',
      specialty: 'فني سباكة وكهرباء معتمد',
      rating: 4.8,
    },
  ]);

  console.log('Seed completed: 4 categories, 6 services, 1 admin, 2 technicians.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
