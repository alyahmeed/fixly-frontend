import { Category } from '../models/Category.js';
import { Service } from '../models/Service.js';

export async function getCategories(_req, res, next) {
  try {
    const categories = await Category.find().sort({ createdAt: 1 }).lean();
    const counts = await Service.aggregate([
      { $match: { available: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [String(c._id), c.count]));

    const result = categories.map((cat) => ({
      ...cat,
      serviceCount: countMap.get(String(cat._id)) || 0,
    }));

    return res.json({ categories: result });
  } catch (err) {
    next(err);
  }
}

export async function getServices(req, res, next) {
  try {
    const { category, q, featured } = req.query;
    const filter = { available: true };

    if (category && category !== 'all') {
      const catDoc = await Category.findOne({ slug: String(category).toLowerCase() });
      if (!catDoc) {
        return res.json({ services: [] });
      }
      filter.category = catDoc._id;
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    if (q && String(q).trim()) {
      const regex = new RegExp(String(q).trim(), 'i');
      filter.$or = [{ name: regex }, { description: regex }, { subCategory: regex }];
    }

    const services = await Service.find(filter)
      .populate('category', 'name slug icon')
      .sort({ featured: -1, createdAt: 1 })
      .lean();

    return res.json({ services });
  } catch (err) {
    next(err);
  }
}

export async function getServiceById(req, res, next) {
  try {
    const service = await Service.findById(req.params.id)
      .populate('category', 'name slug icon')
      .lean();
    if (!service) {
      return res.status(404).json({ message: 'الخدمة غير موجودة' });
    }
    return res.json({ service });
  } catch (err) {
    next(err);
  }
}
