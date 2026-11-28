import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  CreditCard,
  Edit3,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  Tag,
  User,
  Wallet,
  Zap,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CITIES } from '../data/categories';
import { useFixly } from '../context/FixlyContext';

const DATE_OPTIONS = [
  { id: 'd1', top: 'اليوم', date: '24 أكتوبر', day: 'الخميس' },
  { id: 'd2', top: 'غداً', date: '25 أكتوبر', day: 'الجمعة' },
  { id: 'd3', top: 'بعد غد', date: '26 أكتوبر', day: 'السبت' },
  { id: 'd4', top: 'الأحد', date: '27 أكتوبر', day: 'صباحي متاح' },
  { id: 'd5', top: 'الإثنين', date: '28 أكتوبر', day: 'فترات كاملة' },
];

const TIME_SLOTS = [
  { id: 'morning', label: 'صباحاً', range: '9:00 ص - 1:00 م', tag: 'سريع' },
  { id: 'afternoon', label: 'بعد الظهر', range: '1:00 م - 5:00 م', tag: 'الأكثر طلباً' },
  { id: 'evening', label: 'مساءً', range: '5:00 م - 9:00 م', tag: 'متاح' },
];

export default function BookingPage() {
  const navigate = useNavigate();
  const { cart, promo, subtotal, discount, total, createBooking, clearCart } = useFixly();

  const [selectedDate, setSelectedDate] = useState(DATE_OPTIONS[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [cityId, setCityId] = useState(CITIES[0].id);
  const [district, setDistrict] = useState(CITIES[0].districts[0]);
  const [street, setStreet] = useState('شارع التسعين الجنوبي، بجوار مجمع البنوك');
  const [building, setBuilding] = useState('عمارة 14B - الطابق الرابع');
  const [apartment, setApartment] = useState('شقة رقم 402');
  const [landmark, setLandmark] = useState('');
  const [customerName, setCustomerName] = useState('م. أحمد الشربيني');
  const [customerPhone, setCustomerPhone] = useState('01012345678');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [submitting, setSubmitting] = useState(false);

  const selectedCity = useMemo(
    () => CITIES.find((c) => c.id === cityId) || CITIES[0],
    [cityId]
  );

  const handleCityChange = (newCityId) => {
    setCityId(newCityId);
    const found = CITIES.find((c) => c.id === newCityId);
    if (found && found.districts.length > 0) {
      setDistrict(found.districts[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);

    const primaryCategory = cart[0]?.service?.category || 'ac';
    const title = cart.map((i) => i.service.title).join(' + ');

    const created = await createBooking({
      category: primaryCategory,
      categoryName: cart[0]?.service?.subLabel || 'صيانة منزلية',
      title,
      items: cart.map((i) => ({
        serviceId: i.service.id,
        title: i.service.title,
        quantity: i.quantity,
        unitPrice: i.service.price,
      })),
      subtotal,
      discount,
      promoCode: promo?.code || null,
      total,
      dateLabel: `${selectedDate.date} 2026 - ${selectedTime.label}`,
      visitDate: selectedDate.date,
      timeSlot: `${selectedTime.label} (${selectedTime.range})`,
      customerName,
      customerPhone,
      city: selectedCity.name,
      district,
      address: `${street}، ${building}، ${apartment}${landmark ? ` (${landmark})` : ''}`,
      notes,
      paymentMethod,
      paymentLabel:
        paymentMethod === 'cash'
          ? 'نقداً بعد إتمام الخدمة'
          : 'بطاقة دفع إلكترونية / ميزة',
    });

    clearCart();
    navigate(`/confirmation/${created.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top 3-Step Indicator */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 mb-6">
          <div className="grid grid-cols-3 gap-3 items-center max-w-3xl mx-auto">
            <Link to="/services/ac" className="flex items-center gap-2.5 text-slate-500 hover:text-primary">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[11px] text-slate-400">الخطوة الأولى</p>
                <p className="text-xs font-bold text-slate-700">اختيار الخدمات</p>
              </div>
            </Link>

            <div className="flex items-center gap-2.5 justify-center">
              <div className="w-8 h-8 rounded-full bg-primary text-white font-black text-sm flex items-center justify-center shrink-0 tabular-nums">
                2
              </div>
              <div>
                <p className="text-[11px] text-primary font-bold">الخطوة الحالية</p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">تحديد الموعد والبيانات</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 justify-end text-slate-400">
              <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                3
              </div>
              <div className="hidden sm:block">
                <p className="text-[11px]">الخطوة القادمة</p>
                <p className="text-xs font-bold">تأكيد ومتابعة الفني</p>
              </div>
            </div>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center space-y-4">
            <h2 className="text-xl font-extrabold text-slate-900">سلة الخدمات فارغة حالياً</h2>
            <p className="text-sm text-slate-500">
              اختر الخدمة التي تحتاجها أولاً ثم عد لإتمام الحجز.
            </p>
            <Link
              to="/services/ac"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold text-sm px-6 py-3 rounded-xl"
            >
              <span>تصفح الخدمات</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main Form */}
            <div className="lg:col-span-8 space-y-5">
              {/* Highlight Strip */}
              <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-slate-900">خدمة فحص سريعة مجدولة</span>
                      <span className="px-2 py-0.5 rounded-full bg-accent-soft text-accent-hover text-[11px] font-bold">
                        متاح اليوم
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      فريق فيكسلي جاهز لمعاينة وإصلاح الأعطال في نفس اليوم بأعلى مقاييس الجودة.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
                  <ShieldCheck className="w-4 h-4" />
                  فني معتمد ومفحوص
                </span>
              </div>

              {/* 1. Date & Time */}
              <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      1. اختر اليوم والوقت المناسب للزيارة
                    </h2>
                    <p className="text-xs text-slate-400">
                      اختر التوقيت الملائم لوجودك في المنزل لاستقبال الفني المختص
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2.5">تاريخ الزيارة</label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {DATE_OPTIONS.map((d) => {
                      const active = selectedDate.id === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDate(d)}
                          className={`rounded-xl p-3 text-center border transition ${
                            active
                              ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                              : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:border-primary/40'
                          }`}
                        >
                          <span
                            className={`block text-[11px] font-semibold ${
                              active ? 'text-blue-100' : 'text-slate-400'
                            }`}
                          >
                            {d.top}
                          </span>
                          <span className="block text-sm font-black mt-0.5 tabular-nums">{d.date}</span>
                          <span
                            className={`block text-[11px] mt-0.5 ${
                              active ? 'text-blue-100' : 'text-slate-500'
                            }`}
                          >
                            {d.day}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2.5">
                    الفترة الزمنية المفضلة
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTime.id === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-xl p-3.5 border text-right flex items-center justify-between gap-2 transition ${
                            active
                              ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                              : 'bg-white border-slate-200 hover:border-primary/40'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-extrabold text-slate-900">{slot.label}</p>
                            <p className="text-xs text-slate-500 tabular-nums mt-0.5">{slot.range}</p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              slot.tag === 'الأكثر طلباً'
                                ? 'bg-primary text-white'
                                : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {slot.tag}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* 2. Location */}
              <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">
                      2. موقع وعنوان تقديم الخدمة
                    </h2>
                    <p className="text-xs text-slate-400">
                      حدد العنوان بدقة لوصول أسرع للفني دون تأخير
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">المدينة *</label>
                    <select
                      value={cityId}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-primary"
                    >
                      {CITIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      الحي أو المنطقة *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-primary"
                    >
                      {selectedCity.districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    اسم الشارع ورقم الميدان *
                  </label>
                  <input
                    type="text"
                    required
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم العمارة / الفيلا ورقم الطابق *
                    </label>
                    <input
                      type="text"
                      required
                      value={building}
                      onChange={(e) => setBuilding(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الشقة أو الوحدة
                    </label>
                    <input
                      type="text"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    علامة مميزة أو إرشادات الوصول
                  </label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="مثال: مدخل خاص من الجهة الخلفية، أمام مسجد الرحمة مباشرة"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary"
                  />
                </div>
              </section>

              {/* 3. Contact Info */}
              <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <User className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">3. بيانات التواصل</h2>
                    <p className="text-xs text-slate-400">
                      سنرسل لك تفاصيل الفني ورابط التتبع اللحظي عبر رسائل WhatsApp و SMS
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      الاسم بالكامل *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الهاتف المحمول (مع واتساب) *
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 overflow-hidden">
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        className="flex-1 bg-transparent px-3.5 py-2.5 text-sm text-slate-800 tabular-nums focus:outline-none"
                        dir="ltr"
                      />
                      <span className="px-3 py-2.5 bg-slate-100 text-xs font-bold text-slate-600 border-r border-slate-200" dir="ltr">
                        +20
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Notes */}
              <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <h2 className="text-base font-extrabold text-slate-900">
                        4. وصف المشكلة أو ملاحظات إضافية
                      </h2>
                      <p className="text-xs text-slate-400">
                        اكتب تفاصيل إضافية لمساعدة الفني في تحضير قطع الغيار والأدوات المناسبة
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400">اختياري</span>
                </div>

                <textarea
                  rows={3}
                  maxLength={300}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="مثال: التكييف في غرفة المعيشة يخرج هواء غير بارد مع صوت أزيز عند بدء التشغيل..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary"
                />
                <p className="text-[11px] text-slate-400 text-left tabular-nums">
                  {notes.length} / 300 حرف
                </p>
              </section>

              {/* 5. Payment Method */}
              <section className="bg-white border border-slate-100 rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900">5. طريقة الدفع المفضلة</h2>
                    <p className="text-xs text-slate-400">
                      لن يتم خصم أو طلب أي مبالغ إلا بعد اكتمال الخدمة والاطمئنان لرضاك بنسبة 100%
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`rounded-2xl p-4 border text-right transition ${
                      paymentMethod === 'cash'
                        ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                        : 'bg-white border-slate-200 hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        الدفع نقداً بعد إتمام الخدمة
                      </span>
                      <Wallet className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      ادفع للفني نقداً أو عبر محافظ الهاتف (فودافون كاش / إنستاباي) بعد استلام الجهاز وتجربته بالكامل.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded-2xl p-4 border text-right transition ${
                      paymentMethod === 'card'
                        ? 'bg-primary-subtle border-primary ring-2 ring-primary/15'
                        : 'bg-white border-slate-200 hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-extrabold text-slate-900">
                        بطاقة دفع إلكترونية / بطاقات ميزة
                      </span>
                      <CreditCard className="w-5 h-5 text-accent" />
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      فيزا، ماستركارد، أو بطاقات ميزة الوطنية. يتم تعليق المبلغ فقط دون سحبه حتى توقيعك على انتهاء العمل.
                    </p>
                  </button>
                </div>
              </section>
            </div>

            {/* Sticky Summary */}
            <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-extrabold text-slate-900">ملخص حجز الخدمات</h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-bold tabular-nums">
                      {cart.reduce((s, i) => s + i.quantity, 0)} خدمات
                    </span>
                  </div>
                  <Link
                    to="/services/ac"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>تعديل</span>
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {cart.map(({ service, quantity }) => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between gap-2 bg-surface-muted rounded-xl p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-900 truncate">{service.title}</p>
                        <p className="text-[11px] text-slate-400 tabular-nums">الكمية: {quantity}</p>
                      </div>
                      <span className="text-xs font-black text-slate-900 tabular-nums shrink-0">
                        {service.price * quantity} ج.م
                      </span>
                    </div>
                  ))}
                </div>

                {promo && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 flex items-center justify-between text-xs font-bold text-emerald-700">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      كود الخصم ({promo.code}) مفعل
                    </span>
                    <span className="tabular-nums">-{discount} ج.م</span>
                  </div>
                )}

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>المجموع الفرعي (الخدمات)</span>
                    <span className="font-bold tabular-nums">{subtotal} ج.م</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>رسوم الانتقال والفحص</span>
                    <span className="font-bold text-emerald-600">مجاناً</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>قيمة الخصم الترويجي</span>
                      <span className="tabular-nums">-{discount} ج.م</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between pt-3 border-t border-slate-100">
                    <div>
                      <span className="text-sm font-extrabold text-slate-900">الإجمالي النهائي المستحق</span>
                      <span className="block text-[11px] text-slate-400">شامل الضريبة وضمان 30 يوم</span>
                    </div>
                    <span className="text-2xl font-black text-primary tabular-nums">{total} ج.م</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md shadow-primary/25 transition"
                >
                  <span>{submitting ? 'جاري تأكيد الحجز...' : 'تأكيد الحجز النهائي'}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-slate-400 text-center">
                  لا تدفع شيئاً الآن - الدفع بعد تقديم الخدمة ورضاك التام
                </p>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <span>ضمان فيكسلي الذهبي</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-500">
                  <li>• ضمان شامل لمدة 30 يوماً على الصيانة وقطع الغيار</li>
                  <li>• فنيون معتمدون ومفحوصون أمنياً بالكامل</li>
                  <li>• إلغاء مجاني بدون أي غرامات حتى ساعتين قبل الموعد</li>
                </ul>
              </div>

              <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">تحتاج مساعدة في حجزك؟</p>
                  <p className="text-[11px] text-slate-400">فريق الدعم متواجد لخدمتك عبر الهاتف</p>
                </div>
                <a
                  href="tel:800123"
                  className="w-9 h-9 rounded-xl bg-primary-subtle text-primary flex items-center justify-center"
                  aria-label="اتصال بالدعم"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
