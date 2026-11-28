# فيكسلي Fixly — منصة الصيانة المنزلية (RTL React Frontend)

واجهة أمامية متكاملة باللغة العربية (`dir="rtl"`, `lang="ar"`) لمنصة **Fixly** لخدمات الصيانة المنزلية الفورية، مبنية باستخدام **React + Vite** و**React Router** و**Tailwind CSS** وخط **Cairo**.

---

## 1. تشغيل المشروع محلياً (How to Run)

```bash
# 1. تثبيت الحزم
npm install

# 2. تشغيل خادم التطوير
npm run dev

# 3. بناء نسخة الإنتاج
npm run build
```

---

## 2. المسارات المتوفرة (Routes)

| المسار | الصفحة | الوصف |
| :--- | :--- | :--- |
| `/` | الصفحة الرئيسية | البحث، التصنيفات، الخدمات الأكثر طلباً، وخطوات العمل |
| `/services/:category` | كتالوج الخدمات | تصفية الخدمات حسب القسم، البحث، إضافة للسلة، وكود الخصم (`FIX15`) |
| `/booking` | صفحة الحجز | اختيار اليوم والفترة الزمنية، العنوان، بيانات التواصل، وطريقة الدفع |
| `/confirmation/:id` | تأكيد الحجز | شاشة تأكيد الطلب (مثل `/confirmation/FIX-1042`) مع متابعة الحالة والفاتورة |
| `/my-orders` | طلباتي | متابعة مراحل الطلب (`StatusStepper`)، بيانات الفني، الفاتورة النهائية، والتقييم |
| `/admin/orders` | لوحة الإدارة | إحصائيات الطلبات، جدول المتابعة، ونافذة تعيين الفني للطلبات الجديدة |
| `/technician` | تطبيق الفني | واجهة الفني الميداني لتحديث مراحل الزيارة خطوة بخطوة |
| `/login` | تسجيل الدخول | تسجيل دخول العميل أو الفني أو الإدارة |
| `/register` | حساب جديد | إنشاء حساب جديد على المنصة |

---

## 3. هيكل المجلدات (Folder Structure)

```text
src/
├── components/          # المكونات القابلة لإعادة الاستخدام
│   ├── CategoryCard.jsx
│   ├── Footer.jsx
│   ├── Navbar.jsx
│   ├── OrderCard.jsx
│   ├── RatingForm.jsx
│   ├── ServiceCard.jsx
│   ├── StatsCard.jsx
│   └── StatusStepper.jsx
├── context/             # إدارة الحالة المشتركة (السلة، الطلبات، التقييم)
│   └── FixlyContext.jsx
├── data/                # البيانات التجريبية المحلية (Mock Data)
│   ├── bookings.js
│   ├── categories.js
│   ├── services.js
│   └── technicians.js
├── pages/               # صفحات التطبيق الرئيسية
│   ├── AdminOrdersPage.jsx
│   ├── BookingPage.jsx
│   ├── ConfirmationPage.jsx
│   ├── LandingPage.jsx
│   ├── MyOrdersPage.jsx
│   ├── ServicesPage.jsx
│   └── TechnicianPage.jsx
├── services/            # طبقة الـ API المعزولة (جاهزة للربط مع الـ Backend)
│   ├── bookingsApi.js
│   ├── servicesApi.js
│   └── techniciansApi.js
├── App.jsx
├── index.css
└── main.jsx
```

---

## 4. أماكن التعديل السريع (Editing Colors, Text & Mock Data)

- **الألوان والخطوط:**
  - عدّل الألوان الأساسية (`primary: #2563EB`, `accent: #F97316`) في [`tailwind.config.js`](./tailwind.config.js).
  - إعدادات الخط (`Cairo`) واتجاه الصفحة (`dir="rtl"`, `lang="ar"`) موجودة في [`index.html`](./index.html) و[`src/index.css`](./src/index.css).
- **البيانات التجريبية (Mock Data):**
  - الأقسام والمدن وأكواد الخصم: [`src/data/categories.js`](./src/data/categories.js)
  - الخدمات والأسعار والمدد: [`src/data/services.js`](./src/data/services.js)
  - الفنيون المعتمدون: [`src/data/technicians.js`](./src/data/technicians.js)
  - الطلبات المبدئية ومراحل الحالة: [`src/data/bookings.js`](./src/data/bookings.js)
- **ربط الـ Backend الحقيقي لاحقاً:**
  - جميع استدعاءات البيانات معزولة داخل مجلد `src/services/` (`servicesApi.js`, `bookingsApi.js`, `techniciansApi.js`)؛ يمكن استبدال دوالها بـ `fetch` أو `axios` دون تعديل واجهات الصفحات.
