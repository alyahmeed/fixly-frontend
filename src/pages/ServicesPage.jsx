import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Trash2,
  Tag,
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  UserCheck,
  MessageCircle,
  Snowflake,
  Wrench,
  Zap,
  Cpu,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import Layout from '../components/Layout';
import ServiceCard from '../components/ServiceCard';
import { useFixly } from '../context/FixlyContext';

const CAT_ICONS = {
  Snowflake,
  Wrench,
  Zap,
  Cpu,
  Sparkles,
};

export default function ServicesPage() {
  const { category: paramCategory } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    categories,
    services,
    cart,
    coupon,
    subtotal,
    discount,
    total,
    removeFromCart,
    applyCoupon,
    removeCoupon,
  } = useFixly();

  const activeCategory =
    categories.find((c) => c.slug === paramCategory) || categories[0];

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [subFilter, setSubFilter] = useState('الكل');
  const [couponInput, setCouponInput] = useState(coupon?.code || 'FIX15');
  const [couponFeedback, setCouponFeedback] = useState(null);

  const categoryServices = useMemo(
    () => services.filter((s) => s.category === activeCategory.slug),
    [services, activeCategory.slug]
  );

  const subCategories = useMemo(() => {
    const unique = Array.from(new Set(categoryServices.map((s) => s.subCategory)));
    return ['الكل', ...unique];
  }, [categoryServices]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryServices.filter((s) => {
      const matchesSub = subFilter === 'الكل' || s.subCategory === subFilter;
      const matchesQuery =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q);
      return matchesSub && matchesQuery;
    });
  }, [categoryServices, subFilter, query]);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.ok) {
      setCouponFeedback({ type: 'success', text: `تم تطبيق الكوبون (${res.coupon.code}) بنجاح` });
    } else {
      setCouponFeedback({ type: 'error', text: res.message });
    }
  };

  const ActiveIcon = CAT_ICONS[activeCategory.icon] || Snowflake;
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500">
          <Link to="/" className="hover:text-primary font-semibold">
            الرئيسية
          </Link>
          <span>/</span>
          <span>الخدمات</span>
          <span>/</span>
          <span className="text-slate-900 font-bold">{activeCategory.name}</span>
        </nav>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const Icon = CAT_ICONS[cat.icon] || Wrench;
            const isActive = cat.slug === activeCategory.slug;
            return (
              <Link
                key={cat.slug}
                to={`/services/${cat.slug}`}
                onClick={() => setSubFilter('الكل')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold shrink-0 border transition ${
                  isActive
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.name}</span>
                {isActive && (
                  <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] tabular-nums">
                    {categoryServices.length}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Search & Sub-category Filters */}
        <div className="bg-white rounded-xl border border-slate-200 p-3 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="flex-1 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`ابحث في خدمات ${activeCategory.name}...`}
              className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubFilter(sub)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition ${
                  subFilter === sub
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Services Area (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Category Hero Banner */}
            <div className="rounded-2xl bg-gradient-to-l from-primary to-blue-700 text-white p-6 sm:p-7 relative overflow-hidden shadow-md">
              <div className="relative z-10 max-w-xl space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{activeCategory.badge || 'خدمة معتمدة'}</span>
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold">
                  {activeCategory.heroTitle}
                </h1>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  {activeCategory.heroSubtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-blue-50">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    فنيون معتمدون ومفحوصون
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-amber-300" />
                    ضمان شامل 30 يوماً
                  </span>
                </div>
              </div>
              <ActiveIcon className="hidden sm:block absolute left-6 bottom-4 w-32 h-32 text-white/10" />
            </div>

            {/* Services Grid Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">
                  باقات الصيانة والإصلاح الفوري
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tabular-nums">
                  {filteredServices.length} خدمات
                </span>
              </div>
              <p className="text-xs text-slate-500">
                أسعار شفافة محددة مسبقاً شاملة الكشف
              </p>
            </div>

            {/* Services Cards */}
            {filteredServices.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {filteredServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2">
                <p className="text-sm font-bold text-slate-800">
                  لا توجد خدمات مطابقة لبحثك حالياً
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSubFilter('الكل');
                  }}
                  className="text-xs font-bold text-primary hover:underline"
                >
                  عرض جميع خدمات {activeCategory.name}
                </button>
              </div>
            )}

            {/* Guarantee Strip */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>كيف تضمن فيكسلي راحتك أثناء تنفيذ الخدمة؟</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  {
                    num: '1',
                    title: 'حماية تامة لمنزلك',
                    desc: 'استخدام أغطية حماية وأدوات مخصصة للحفاظ على نظافة الأثاث والجدران.',
                  },
                  {
                    num: '2',
                    title: 'فحص ومعايرة دقيقة',
                    desc: 'اختبار كفاءة الجهاز بالأدوات الرقمية قبل وبعد إتمام الصيانة.',
                  },
                  {
                    num: '3',
                    title: 'ضمان 30 يوماً معتمد',
                    desc: 'إذا تكرر العطل خلال شهر، نرسل الفني لإعادة الفحص والإصلاح مجاناً.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="bg-slate-50 rounded-xl p-3.5 border border-slate-100"
                  >
                    <span className="inline-flex w-6 h-6 rounded-md bg-primary-subtle text-primary text-xs font-extrabold items-center justify-center mb-2 tabular-nums">
                      {item.num}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Order Summary Sidebar (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary" />
                  <h3 className="text-base font-extrabold text-slate-900">
                    ملخص الطلب
                  </h3>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-bold tabular-nums">
                  {totalCartItems} خدمات مختارة
                </span>
              </div>

              {cart.length === 0 ? (
                <div className="py-8 text-center space-y-2">
                  <p className="text-xs font-semibold text-slate-500">
                    لم تقم بإضافة أي خدمات بعد
                  </p>
                  <p className="text-[11px] text-slate-400">
                    اضغط على «إضافة للطلب» في أي خدمة للبدء
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 max-h-64 overflow-y-auto pl-1">
                    {cart.map((item) => (
                      <div
                        key={item.serviceId}
                        className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100 last:border-0 last:pb-0"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-snug">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                            الكمية: {item.quantity} • {item.price} ج.م / وحدة
                          </p>
                        </div>
                        <div className="text-left shrink-0">
                          <p className="text-xs font-extrabold text-slate-900 tabular-nums">
                            {item.price * item.quantity} ج.م
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.serviceId)}
                            className="inline-flex items-center gap-1 text-[11px] text-rose-500 hover:text-rose-700 mt-1"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>حذف</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Input */}
                  <form onSubmit={handleApplyCoupon} className="space-y-2 pt-2 border-t border-slate-100">
                    <label className="block text-[11px] font-bold text-slate-600">
                      كوبون الخصم أو العرض الخاص (جرّب FIX15)
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        placeholder="أدخل الكود..."
                        className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                      >
                        تطبيق
                      </button>
                    </div>
                    {coupon && (
                      <div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-emerald-700">
                        <span className="flex items-center gap-1">
                          <Tag className="w-3.5 h-3.5" />
                          تم تطبيق الكوبون ({coupon.code}) بنجاح
                        </span>
                        <button
                          type="button"
                          onClick={removeCoupon}
                          className="text-rose-600 hover:underline"
                        >
                          إزالة
                        </button>
                      </div>
                    )}
                    {couponFeedback && couponFeedback.type === 'error' && (
                      <p className="text-[11px] text-rose-600 font-semibold">
                        {couponFeedback.text}
                      </p>
                    )}
                  </form>

                  {/* Totals */}
                  <div className="bg-slate-50 rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>المجموع الفرعي للخدمات</span>
                      <span className="font-bold tabular-nums">{subtotal} ج.م</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>رسوم الفحص وانتقال الفني</span>
                      <span className="font-bold text-emerald-600">مجاناً (مع الطلب)</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex items-center justify-between text-accent font-bold">
                        <span>خصم الكوبون الترويجي</span>
                        <span className="tabular-nums">-{discount} ج.م</span>
                      </div>
                    )}
                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-extrabold text-slate-900">
                          الإجمالي النهائي
                        </p>
                        <p className="text-[10px] text-slate-400">
                          شامل الضريبة وضمان 30 يوماً
                        </p>
                      </div>
                      <p className="text-xl font-black text-primary tabular-nums">
                        {total} <span className="text-xs font-bold">ج.م</span>
                      </p>
                    </div>
                  </div>
                </>
              )}

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => navigate('/booking')}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-extrabold shadow-sm transition"
              >
                <span>متابعة للحجز واختيار الموعد</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* Assurance Points */}
              <div className="space-y-2 pt-2 text-[11px] text-slate-500">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                  <span>ضمان ذهبي 30 يوماً: صيانة مجانية إذا تكررت المشكلة</span>
                </p>
                <p className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-primary shrink-0" />
                  <span>دفع آمن ومرن: ادفع نقداً أو بالبطاقة بعد إتمام العمل</span>
                </p>
                <p className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>فحص أمني: جميع الفنيين خاضعون للفحص المهني والأمني</span>
                </p>
              </div>
            </div>

            {/* Quick Consultation */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    استشارة فنية فورية؟
                  </p>
                  <p className="text-[11px] text-slate-500">
                    فريقنا متاح لمساعدتك في اختيار الخدمة
                  </p>
                </div>
              </div>
              <a
                href="tel:FIXLY-800-123"
                className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-bold text-primary"
              >
                اتصل بنا
              </a>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
}
