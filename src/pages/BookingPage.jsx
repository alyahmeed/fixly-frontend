import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  MapPin,
  User,
  FileText,
  CreditCard,
  Banknote,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Zap,
  Tag,
} from 'lucide-react';
import Layout from '../components/Layout';
import { useFixly } from '../context/FixlyContext';

const DATES = [
  { id: 'today', top: 'اليوم', label: '24 أكتوبر', sub: 'الخميس' },
  { id: 'tomorrow', top: 'غداً', label: '25 أكتوبر', sub: 'الجمعة' },
  { id: 'day3', top: 'بعد غد', label: '26 أكتوبر', sub: 'السبت' },
  { id: 'day4', top: 'الأحد', label: '27 أكتوبر', sub: 'صباحي متاح' },
  { id: 'day5', top: 'الإثنين', label: '28 أكتوبر', sub: 'فترات كاملة' },
];

const SLOTS = [
  { id: 'morning', label: 'صباحاً', time: '9:00 ص - 1:00 م', badge: 'سريع' },
  { id: 'afternoon', label: 'بعد الظهر', time: '1:00 م - 5:00 م', badge: 'الأكثر طلباً' },
  { id: 'evening', label: 'مساءً', time: '5:00 م - 9:00 م', badge: 'متاح' },
];

export default function BookingPage() {
  const navigate = useNavigate();
  const {
    cart,
    services,
    coupon,
    subtotal,
    discount,
    total,
    addToCart,
    removeCoupon,
    createBooking,
  } = useFixly();

  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[1]);
  const [form, setForm] = useState({
    city: 'القاهرة',
    district: 'التجمع الخامس - القاهرة الجديدة',
    street: 'شارع التسعين الجنوبي، بجوار مجمع البنوك',
    building: 'عمارة 14B - الطابق الرابع',
    apartment: 'شقة رقم 402',
    landmark: '',
    name: 'م. أحمد الشربيني',
    phone: '01012345678',
    notes: '',
    paymentMethod: 'cash',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    const created = await createBooking({
      items: cart,
      subtotal,
      discount,
      couponCode: coupon?.code || null,
      total,
      scheduledDate: selectedDate.top,
      scheduledDayLabel: selectedDate.label,
      scheduledSlot: selectedSlot.time,
      customer: {
        name: form.name,
        phone: form.phone,
        city: form.city,
        district: form.district,
        street: form.street,
        building: form.building,
        apartment: form.apartment,
        landmark: form.landmark,
      },
      notes: form.notes,
      paymentMethod: form.paymentMethod,
    });
    setSubmitting(false);
    navigate(`/confirmation/${created.id}`);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Top 3-Step Booking Progress */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
              ✓
            </span>
            <div>
              <p className="text-[11px] text-slate-400">الخطوة الأولى</p>
              <p className="text-xs font-bold text-slate-700">اختيار الخدمات</p>
            </div>
          </div>

          <div className="hidden sm:block flex-1 h-0.5 bg-primary/30 mx-2" />

          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-extrabold tabular-nums">
              2
            </span>
            <div>
              <p className="text-[11px] text-primary font-bold">الخطوة الحالية</p>
              <p className="text-xs font-extrabold text-slate-900">
                تحديد الموعد والبيانات
              </p>
            </div>
          </div>

          <div className="hidden sm:block flex-1 h-0.5 bg-slate-200 mx-2" />

          <div className="flex items-center gap-3 opacity-60">
            <span className="w-7 h-7 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold tabular-nums">
              3
            </span>
            <div>
              <p className="text-[11px] text-slate-400">الخطوة القادمة</p>
              <p className="text-xs font-bold text-slate-700">
                تأكيد ومتابعة الفني
              </p>
            </div>
          </div>
        </div>

        {/* Empty Cart Helper */}
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">
              سلة الخدمات فارغة حالياً
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              اختر خدمة من قائمة الخدمات أو أضف الباقة الأكثر طلباً للمتابعة إلى تأكيد الحجز.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => addToCart(services[0])}
                className="px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-bold transition"
              >
                إضافة «{services[0].title}» ({services[0].price} ج.م)
              </button>
              <Link
                to="/services/ac"
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition"
              >
                تصفح جميع الخدمات
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleConfirm}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Right: Main Form Sections (8 cols) */}
            <div className="lg:col-span-8 space-y-5">
              {/* Urgency Banner */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-accent text-white flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        خدمة فحص سريعة مجدولة
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-accent text-white text-[10px] font-bold">
                        متاح اليوم
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      فريق فيكسلي جاهز لمعاينة وإصلاح الأعطال في نفس اليوم بأعلى مقاييس الجودة.
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-primary flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" />
                  فني معتمد ومفحوص
                </span>
              </div>

              {/* 1. Date & Time */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      1. اختر اليوم والوقت المناسب للزيارة
                    </h2>
                    <p className="text-xs text-slate-500">
                      اختر التوقيت الملائم لوجودك في المنزل لاستقبال الفني المختص
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    تاريخ الزيارة
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {DATES.map((d) => {
                      const active = selectedDate.id === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`p-3 rounded-xl border text-center transition ${
                            active
                              ? 'bg-primary text-white border-primary shadow-sm'
                              : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          <p
                            className={`text-[11px] font-bold ${
                              active ? 'text-blue-100' : 'text-slate-500'
                            }`}
                          >
                            {d.top}
                          </p>
                          <p className="text-sm font-extrabold mt-0.5 tabular-nums">
                            {d.label}
                          </p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              active ? 'text-blue-100' : 'text-slate-400'
                            }`}
                          >
                            {d.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    الفترة الزمنية المفضلة
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {SLOTS.map((slot) => {
                      const active = selectedSlot.id === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`p-3.5 rounded-xl border text-right flex items-center justify-between gap-2 transition ${
                            active
                              ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                              : 'bg-white border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-extrabold text-slate-900">
                              {slot.label}
                            </p>
                            <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                              {slot.time}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              active
                                ? 'bg-primary text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {slot.badge}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 2. Address */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      2. موقع وعنوان تقديم الخدمة
                    </h2>
                    <p className="text-xs text-slate-500">
                      حدد العنوان بدقة لوصول أسرع للفني دون تأخير
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      المدينة <span className="text-rose-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.city}
                      onChange={(e) => handleField('city', e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      الحي أو المنطقة <span className="text-rose-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.district}
                      onChange={(e) => handleField('district', e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    اسم الشارع ورقم الميدان <span className="text-rose-500">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={form.street}
                    onChange={(e) => handleField('street', e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم العمارة / الفيلا ورقم الطابق <span className="text-rose-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.building}
                      onChange={(e) => handleField('building', e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الشقة أو الوحدة
                    </label>
                    <input
                      type="text"
                      value={form.apartment}
                      onChange={(e) => handleField('apartment', e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    علامة مميزة أو إرشادات الوصول
                  </label>
                  <input
                    type="text"
                    value={form.landmark}
                    onChange={(e) => handleField('landmark', e.target.value)}
                    placeholder="مثال: مدخل خاص من الجهة الخلفية، أمام مسجد الرحمة مباشرة"
                    className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              {/* 3. Contact Info */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      3. بيانات التواصل
                    </h2>
                    <p className="text-xs text-slate-500">
                      سنرسل لك تفاصيل الفني ورابط التتبع اللحظي عبر رسائل WhatsApp و SMS
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      الاسم بالكامل <span className="text-rose-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => handleField('name', e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الهاتف المحمول (مع واتساب) <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        required
                        type="tel"
                        dir="ltr"
                        value={form.phone}
                        onChange={(e) => handleField('phone', e.target.value)}
                        className="flex-1 h-11 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:border-primary"
                      />
                      <span className="h-11 px-3 rounded-lg border border-slate-200 bg-slate-100 flex items-center text-xs font-bold text-slate-700 tabular-nums">
                        +20
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. Notes */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        4. وصف المشكلة أو ملاحظات إضافية
                      </h2>
                      <p className="text-xs text-slate-500">
                        اكتب تفاصيل إضافية لمساعدة الفني في تحضير قطع الغيار والأدوات المناسبة
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400">اختياري</span>
                </div>

                <textarea
                  rows={3}
                  maxLength={300}
                  value={form.notes}
                  onChange={(e) => handleField('notes', e.target.value)}
                  placeholder="مثال: التكييف في غرفة المعيشة يخرج هواء غير بارد، يرجى إحضار سلم بطول 3 أمتار..."
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-primary"
                />
                <div className="text-left text-[11px] text-slate-400 tabular-nums">
                  {form.notes.length} / 300 حرف
                </div>
              </div>

              {/* 5. Payment Method */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    5. طريقة الدفع المفضلة
                  </h2>
                  <p className="text-xs text-slate-500">
                    لن يتم خصم أو طلب أي مبالغ إلا بعد اكتمال الخدمة والاطمئنان لرضاك بنسبة 100%
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => handleField('paymentMethod', 'cash')}
                    className={`p-4 rounded-xl border text-right space-y-2 transition ${
                      form.paymentMethod === 'cash'
                        ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">
                        الدفع نقداً بعد إتمام الخدمة
                      </span>
                      <Banknote className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      ادفع للفني نقداً أو عبر محافظ الهاتف (فودافون كاش / إنستاباي) بعد استلام الجهاز وتجربته بالكامل.
                    </p>
                    <p className="text-[11px] font-bold text-primary flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      الخيار الأكثر راحة وأماناً لعملائنا
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleField('paymentMethod', 'card')}
                    className={`p-4 rounded-xl border text-right space-y-2 transition ${
                      form.paymentMethod === 'card'
                        ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-slate-900">
                        بطاقة دفع إلكترونية / بطاقات ميزة
                      </span>
                      <CreditCard className="w-5 h-5 text-slate-600" />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      فيزا، ماستركارد، أو بطاقات ميزة الوطنية. يتم تعليق المبلغ فقط دون سحبه حتى توقيعك على انتهاء العمل.
                    </p>
                    <div className="flex items-center gap-1.5 pt-1">
                      {['Visa', 'Mastercard', 'Meeza'].map((card) => (
                        <span
                          key={card}
                          className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-bold text-slate-600"
                        >
                          {card}
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Left: Sticky Booking Summary (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900">
                      ملخص حجز الخدمات
                    </h3>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {cart.length} خدمات مختارة
                    </p>
                  </div>
                  <Link
                    to="/services/ac"
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    تعديل
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {cart.map((item) => (
                    <div
                      key={item.serviceId}
                      className="bg-slate-50 rounded-xl p-3 flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-slate-500 tabular-nums">
                          الكمية: {item.quantity}
                        </p>
                      </div>
                      <span className="text-xs font-extrabold text-slate-900 tabular-nums shrink-0">
                        {item.price * item.quantity} ج.م
                      </span>
                    </div>
                  ))}
                </div>

                {coupon && (
                  <div className="bg-accent-soft/70 border border-orange-200 rounded-xl px-3 py-2 flex items-center justify-between text-xs font-bold text-orange-800">
                    <span className="flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      كود الخصم ({coupon.code}) مفعل
                    </span>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-[11px] text-rose-700 hover:underline"
                    >
                      إزالة
                    </button>
                  </div>
                )}

                <div className="space-y-2 text-xs pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>المجموع الفرعي (الخدمات)</span>
                    <span className="font-bold tabular-nums">{subtotal} ج.م</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>رسوم الانتقال والفحص</span>
                    <span className="font-bold text-emerald-600">مجاناً</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-accent font-bold">
                      <span>قيمة الخصم الترويجي</span>
                      <span className="tabular-nums">-{discount} ج.م</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">
                        الإجمالي النهائي المستحق
                      </p>
                      <p className="text-[10px] text-slate-400">
                        شامل الضريبة وضمان 30 يوم
                      </p>
                    </div>
                    <p className="text-2xl font-black text-primary tabular-nums">
                      {total} <span className="text-xs font-bold">ج.م</span>
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-extrabold shadow-md transition"
                >
                  <span>{submitting ? 'جاري تأكيد الحجز...' : 'تأكيد الحجز النهائي'}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <p className="text-[11px] text-center text-slate-400">
                  لا تدفع شيئاً الآن - الدفع بعد تقديم الخدمة ورضاك التام
                </p>
              </div>

              {/* Golden Guarantee */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <span>ضمان فيكسلي الذهبي</span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-slate-600">
                  <li>• ضمان شامل لمدة 30 يوماً على الصيانة وقطع الغيار</li>
                  <li>• فنيون معتمدون ومفحوصون أمنياً ومهنياً بالكامل</li>
                  <li>• إلغاء مجاني بدون أي غرامات حتى ساعتين قبل الموعد</li>
                </ul>
              </div>

              {/* Need Help */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    تحتاج مساعدة في حجزك؟
                  </p>
                  <p className="text-[11px] text-slate-500">
                    فريق الدعم متواجد لخدمتك عبر الهاتف
                  </p>
                </div>
                <a
                  href="tel:FIXLY-800-123"
                  className="w-9 h-9 rounded-lg bg-primary-subtle text-primary flex items-center justify-center"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </aside>
          </form>
        )}
      </div>
    </Layout>
  );
}
