import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'يرجى تسجيل الدخول للمتابعة' });
    }

    const token = authHeader.slice(7).trim();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: 'المستخدم غير موجود أو تم حذف الحساب' });
    }
    if (!user.isActive) {
      return res.status(403).json({ message: 'تم إيقاف هذا الحساب. تواصل مع الإدارة' });
    }

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'انتهت صلاحية الجلسة، يرجى تسجيل الدخول مرة أخرى' });
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'غير مصرح لك بالوصول إلى هذا المسار' });
    }
    next();
  };
}
