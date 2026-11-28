# فيكسلي Fixly — منصة الصيانة المنزلية (Full-Stack: React + Express + MongoDB)

تطبيق متكامل باللغة العربية (`dir="rtl"`, `lang="ar"`) لمنصة **Fixly** لخدمات الصيانة المنزلية الفورية:
- **الواجهة الأمامية (Frontend):** React + Vite + React Router + Tailwind CSS + خط Cairo.
- **الخادم الخلفي (Backend):** Node.js + Express + MongoDB Atlas (Mongoose) + JWT + bcryptjs.

---

## 1. التشغيل المحلي (Local Development)

### أ) تشغيل الـ Backend
```bash
cd backend
npm install
# عدّل ملف .env وأضف MONGODB_URI و JWT_SECRET
npm run seed   # إنشاء الأقسام الـ 4 والخدمات وحساب الإدارة وفنيَين
npm run dev    # يعمل على http://localhost:5000
```

### ب) تشغيل الـ Frontend
```bash
# من المجلد الرئيسي للمشروع
npm install
# تأكد من وجود VITE_API_URL=http://localhost:5000/api في ملف .env
npm run dev    # يعمل على http://localhost:5173
```

---

## 2. الحسابات التجريبية بعد تشغيل `npm run seed`

| الدور | البريد الإلكتروني | كلمة المرور الافتراضية |
| :--- | :--- | :--- |
| الإدارة (`admin`) | `admin@fixly.eg` | `Admin@123` |
| فني 1 (`technician`) | `karim@fixly.eg` | `Tech@123` |
| فني 2 (`technician`) | `hassan@fixly.eg` | `Tech@123` |
| عميل (`customer`) | سجّل حساباً جديداً من `/register` | — |

*(يمكنك تغيير كلمات المرور الافتراضية للـ seed عبر `SEED_ADMIN_PASSWORD` و`SEED_TECH_PASSWORD` في `backend/.env` قبل تشغيل `npm run seed`).*

---

## 3. النشر على Render (الـ Backend) وVercel (الـ Frontend)

### الخطوة 1: إعداد MongoDB Atlas
1. أنشئ Cluster مجاني على [MongoDB Atlas](https://www.mongodb.com/atlas).
2. من **Database Access** أنشئ مستخدماً بصلاحية `Read and write to any database`.
3. من **Network Access** أضف `0.0.0.0/0` للسماح باتصال Render.
4. انسخ رابط الاتصال `MONGODB_URI`.

### الخطوة 2: نشر الـ Backend على Render
1. افتح [Render](https://render.com) → **New +** → **Web Service** واربط ريبو `alyahmeed/fixly-frontend`.
2. اضبط الإعدادات التالية:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. أضف متغيرات البيئة (**Environment Variables**):
   - `MONGODB_URI`: رابط MongoDB Atlas
   - `JWT_SECRET`: نص عشوائي طويل وآمن
   - `JWT_EXPIRES_IN`: `7d`
   - `CLIENT_URL`: `https://fixly-frontend-iota.vercel.app`
4. بعد نجاح النشر، افتح **Shell** في Render (أو شغّل محلياً مع رابط Atlas) ونفّذ:
   ```bash
   npm run seed
   ```
5. تأكد أن رابط الفحص يعمل: `https://<your-render-app>.onrender.com/api/health`.

### الخطوة 3: تحديث Vercel (الـ Frontend)
1. افتح مشروعك في [Vercel](https://vercel.com) → **Settings** → **Environment Variables**.
2. أضف المتغير:
   - **Name:** `VITE_API_URL`
   - **Value:** `https://<your-render-app>.onrender.com/api`
3. من تبويب **Deployments** اضغط **Redeploy** لتطبيق المتغير الجديد في البناء.

---

## 4. المسارات المتوفرة (Frontend Routes)

| المسار | الصفحة | الصلاحية |
| :--- | :--- | :--- |
| `/` | الصفحة الرئيسية | عام |
| `/services/:category` | كتالوج الخدمات | عام |
| `/login` | تسجيل الدخول | عام |
| `/register` | إنشاء حساب جديد | عام |
| `/booking` | حجز خدمة | `customer` |
| `/confirmation/:id` | تفاصيل وتأكيد الطلب | `customer` / `technician` / `admin` |
| `/my-orders` | طلبات العميل | `customer` |
| `/admin/orders` | لوحة الإدارة | `admin` |
| `/technician` | تطبيق الفني | `technician` |
