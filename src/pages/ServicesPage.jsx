import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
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
  X,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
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
    categories,
    services,
    catalogLoading,
    catalogError,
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
    () =>
      categories.find((c) => c.slug === category) ||
      categories[0] || {
        slug: category,
        name: 'الخدمات',
        icon: 'Wrench',
        serviceCount: 0,
      },
    [categories, category]
  );

  const categoryServices = useMemo(
    () => services.filter((s) => s.category === activeCategory.slug),
    [services, activeCategory.slug]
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

  const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
  const ActiveIcon = CAT_ICON[activeCategory.icon] || Snowflake;

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted pb-20 lg:pb-0">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Compact Header & Breadcrumb */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2">
              <Link to="/" className="inline-flex items-center gap-1 hover:text-primary">
                <Home className="w-3.5 h-3.5" />
                <span>الرئيسية</span>
              </Link>
              <span>/</span>
              <span>الخدمات</span>
              <span>/</span>
              <span className="font-bold text-slate-900">{activeCategory.name}</span>
            </nav>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-2xl bg-primary text-white inline-flex items-center justify-center shrink-0">
                <ActiveIcon className="w-5 h-5" />
              </span>
              <span>خدمات {activeCategory.name}</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              اختر الخدمة المناسبة وأضفها لطلبك بأسعار ثابتة وواضحة شاملة الكشف وضمان 30 يوماً
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-2xl self-start">
            <BadgeCheck className="w-4 h-4 shrink-0" />
            <span>فنيون معتمدون • أسعار محددة مسبقاً</span>
          </div>
        </div>

        {/* Category Switcher */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => {
            const Icon = CAT_ICON[cat.icon] || Wrench;
            const isActive = cat.slug === activeCategory.slug;
            return (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                className={`flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-extrabold transition border ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-md shadow-primary/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-primary/40'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{cat.name}</span>
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] tabular-nums ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {cat.serviceCount}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Search & Sub-category Filters */}
        <div className="bg-white border border-slate-100 rounded-2xl p-3.5 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 px-2">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`ابحث في خدمات ${activeCategory.name}...`}
              className="w-full text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="p-1 text-slate-400 hover:text-slate-600"
                aria-label="مسح البحث"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold transition ${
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

        {/* 2-Column Layout: Large Service Cards + Sticky Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Large Service Cards List */}
          <div className="lg:col-span-8 space-y-5">
            {catalogError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold px-4 py-3 rounded-2xl">
                {catalogError}
              </div>
            )}
            {catalogLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-56 rounded-3xl bg-white border border-slate-100 animate-pulse" />
                ))}
              </div>
            ) : filteredServices.length === 0 ? (
              <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-3">
                <p className="text-base font-bold text-slate-800">
                  لا توجد خدمات مطابقة لبحثك حالياً
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSub('الكل');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold"
                >
                  عرض جميع خدمات {activeCategory.name}
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {filteredServices.map((service) => (
                  <ServiceCard key={service.id} service={service} variant="large" />
                ))}
              </div>
            )}
          </div>

          {/* Sticky Order Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h2 className="text-base font-extrabold text-slate-900">ملخص الطلب</h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-bold tabular-nums">
                  {totalItems} خدمات مختارة
                </span>
              </div>

              {cart.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  لم تختر أي خدمة بعد. اضغط «إضافة للطلب» على الخدمة المطلوبة.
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
                      تم تطبيق الكوبون ({promo.code})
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
                className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl font-extrabold text-sm transition shadow-md ${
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
                  <span>دفع آمن ومرن: ادفع نقداً أو بالبطاقة بعد إتمام العمل</span>
                </li>
              </ul>
            </div>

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

      {/* Mobile Sticky Bottom Bar */}
      {cart.length > 0 && (
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-slate-200 px-4 py-3 flex items-center justify-between gap-3 shadow-lg">
          <div>
            <p className="text-[11px] text-slate-500 tabular-nums">{totalItems} خدمات مختارة</p>
            <p className="text-base font-black text-primary tabular-nums">{total} ج.م</p>
          </div>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 bg-primary text-white text-sm font-extrabold px-5 py-3 rounded-xl shadow-sm"
          >
            <span>متابعة للحجز</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>
      )}

      <Footer />
    </div>
  );
}
