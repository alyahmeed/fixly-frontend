import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Home,
  MessageCircle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Tag,
  Trash2,
  Wrench,
  Zap,
  Refrigerator,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import { CATEGORIES } from '../data/categories';
import { SERVICES } from '../data/services';
import { useFixly } from '../context/FixlyContext';

const CAT_ICON = {
  Snowflake,
  Wrench,
  Zap,
  Refrigerator,
};

export default function ServicesPage() {
  const { category = 'ac' } = useParams();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const {
    cart,
    promo,
    subtotal,
    discount,
    total,
    removeFromCart,
    applyPromoCode,
    removePromoCode,
  } = useFixly();

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedSub, setSelectedSub] = useState('الكل');
  const [promoInput, setPromoInput] = useState(promo?.code || 'FIX15');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    setSelectedSub('الكل');
  }, [category]);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.slug === category) || CATEGORIES[0],
    [category]
  );

  const categoryServices = useMemo(
    () => SERVICES.filter((s) => s.category === activeCategory.slug),
    [activeCategory.slug]
  );

  const subCategories = useMemo(() => {
    const subs = Array.from(new Set(categoryServices.map((s) => s.subCategory)));
    return ['الكل', ...subs];
  }, [categoryServices]);

  const filteredServices = useMemo(() => {
    return categoryServices.filter((s) => {
      const matchesSub = selectedSub === 'الكل' || s.subCategory === selectedSub;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q);
      return matchesSub && matchesQuery;
    });
  }, [categoryServices, selectedSub, searchQuery]);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    if (!res.ok) {
      setPromoError('كود الخصم غير صحيح. جرب FIX15');
    } else {
      setPromoError('');
    }
  };

  const ActiveIcon = CAT_ICON[activeCategory.icon] || Snowflake;

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-5">
          <Link to="/" className="inline-flex items-center gap-1 hover:text-primary">
            <Home className="w-3.5 h-3.5" />
            <span>الرئيسية</span>
          </Link>
          <span>/</span>
          <span>الخدمات</span>
          <span>/</span>
          <span className="font-bold text-slate-900">{activeCategory.name}</span>
        </nav>

        {/* Category Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 mb-5">
          {CATEGORIES.map((cat) => {
            const Icon = CAT_ICON[cat.icon] || Wrench;
            const isActive = cat.slug === activeCategory.slug;
            return (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-primary text-white shadow-sm shadow-primary/25'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-primary/40'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
                {isActive && (
                  <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[11px] tabular-nums">
                    {categoryServices.length}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Search & Sub-category Filters */}
        <div className="bg-white border border-slate-100 rounded-2xl p-3.5 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 px-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`ابحث في خدمات ${activeCategory.name}...`}
              className="w-full text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedSub === sub
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sub === 'الكل' ? `الكل (${categoryServices.length})` : sub}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Catalog */}
          <div className="lg:col-span-8 space-y-6">
            {/* Blue Category Hero */}
            <div className="bg-gradient-to-l from-primary to-blue-500 rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-primary/20">
              <ActiveIcon className="w-40 h-40 text-white/10 absolute -left-6 -bottom-6 pointer-events-none" />
              <div className="relative z-10 max-w-xl space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                  <ActiveIcon className="w-3.5 h-3.5" />
                  <span>خدمات معتمدة بضمان فيكسلي</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-black">
                  خدمات {activeCategory.name} الاحترافية
                </h1>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  {activeCategory.heroSubtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="w-4 h-4 text-blue-200" />
                    فنيون معتمدون ومفحوصون
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-blue-200" />
                    قطع أصلية بضمان شامل
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-blue-200" />
                    حضور دقيق في الموعد
                  </span>
                </div>
              </div>
            </div>

            {/* Services Grid Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  باقات الصيانة والإصلاح الفوري
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-200/70 text-xs font-bold text-slate-700 tabular-nums">
                  {filteredServices.length} خدمات
                </span>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-500">
                <span className="w-2 h-2 rounded-full bg-accent" />
                أسعار شفافة محددة مسبقاً شاملة الكشف
              </span>
            </div>

            {/* Services Cards */}
            {filteredServices.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center text-slate-500 text-sm">
                لا توجد خدمات مطابقة لبحثك. جرب مسح كلمة البحث أو اختيار قسم آخر.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            )}

            {/* 3-Step Guarantee Box */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>كيف تضمن فيكسلي راحتك أثناء الخدمة؟</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    n: '1',
                    t: 'عزل تام وحماية لمنزلك',
                    d: 'استخدام معدات حماية خاصة لمنع اتساخ الجدران أو الأثاث أثناء العمل.',
                  },
                  {
                    n: '2',
                    t: 'فحص ومعايرة دقيقة',
                    d: 'يتم اختبار كفاءة الجهاز بالأجهزة الرقمية قبل وبعد الخدمة للتأكد من الجودة.',
                  },
                  {
                    n: '3',
                    t: 'ضمان 30 يوماً معتمد',
                    d: 'إذا واجهت أي مشكلة بعد الزيارة نرسل الفني لإعادة الفحص مجاناً.',
                  },
                ].map((step) => (
                  <div key={step.n} className="bg-surface-muted rounded-xl p-4">
                    <span className="inline-flex w-7 h-7 rounded-lg bg-primary-subtle text-primary font-black text-xs items-center justify-center mb-2 tabular-nums">
                      {step.n}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mb-1">{step.t}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{step.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Order Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h2 className="text-base font-extrabold text-slate-900">ملخص الطلب</h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-bold tabular-nums">
                  {cart.reduce((s, i) => s + i.quantity, 0)} خدمات مختارة
                </span>
              </div>

              {cart.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  لم تختر أي خدمة بعد. أضف خدمة من القائمة للبدء.
                </p>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pl-1">
                  {cart.map(({ service, quantity }) => (
                    <div
                      key={service.id}
                      className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 last:border-b-0"
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                          {service.title}
                        </p>
                        <p className="text-[11px] text-slate-400 tabular-nums mt-0.5">
                          الكمية: {quantity} • {service.price} ج.م / للوحدة
                        </p>
                      </div>
                      <div className="text-left shrink-0">
                        <p className="text-sm font-extrabold text-slate-900 tabular-nums">
                          {service.price * quantity} ج.م
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(service.id)}
                          className="text-[11px] text-rose-500 hover:text-rose-600 inline-flex items-center gap-1 mt-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>حذف</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Promo Code */}
              <form onSubmit={handleApplyPromo} className="space-y-2 pt-1">
                <label className="block text-xs font-semibold text-slate-500">
                  كوبون الخصم أو العرض الخاص
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="FIX15"
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800 uppercase focus:outline-none focus:border-primary"
                    dir="ltr"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition"
                  >
                    تطبيق
                  </button>
                </div>
                {promoError && <p className="text-[11px] text-rose-600">{promoError}</p>}
                {promo && (
                  <div className="flex items-center justify-between bg-emerald-50 text-emerald-700 px-3 py-2 rounded-xl text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5" />
                      تم تطبيق الكوبون ({promo.code}) بنجاح
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-emerald-800 underline text-[11px]"
                    >
                      إزالة
                    </button>
                  </div>
                )}
              </form>

              {/* Totals */}
              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>المجموع الفرعي للخدمات</span>
                  <span className="font-bold tabular-nums">{subtotal} ج.م</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>رسوم الفحص وانتقال الفني</span>
                  <span className="font-bold text-emerald-600">مجاناً (مع الطلب)</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>خصم الكوبون الترويجي</span>
                    <span className="tabular-nums">-{discount} ج.م</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-3 border-t border-slate-100">
                  <div>
                    <span className="text-sm font-extrabold text-slate-900">الإجمالي النهائي</span>
                    <span className="block text-[11px] text-slate-400">شامل الضريبة وضمان 30 يوم</span>
                  </div>
                  <div className="text-left">
                    <span className="text-2xl font-black text-primary tabular-nums">{total}</span>
                    <span className="text-xs font-bold text-primary mr-1">ج.م</span>
                  </div>
                </div>
              </div>

              <Link
                to="/booking"
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl font-extrabold text-sm transition shadow-md ${
                  cart.length === 0
                    ? 'bg-slate-200 text-slate-400 pointer-events-none'
                    : 'bg-primary hover:bg-primary-hover text-white shadow-primary/25'
                }`}
              >
                <span>متابعة للحجز واختيار الموعد</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>

              <ul className="space-y-2 pt-2 text-[11px] text-slate-500">
                <li className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>ضمان ذهبي 30 يوم: صيانة مجانية إذا تكررت المشكلة</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>دفع آمن ومرن: ادفع نقداً أو بالبطاقة بعد إتمام العمل ورضاك</span>
                </li>
              </ul>
            </div>

            {/* Support Card */}
            <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">استشارة فنية فورية؟</p>
                  <p className="text-[11px] text-slate-400">فريقنا متاح لمساعدتك في اختيار الخدمة</p>
                </div>
              </div>
              <a
                href="tel:800123"
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-primary hover:bg-primary-subtle transition"
              >
                اتصال
              </a>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
