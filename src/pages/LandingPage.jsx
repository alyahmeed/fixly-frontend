import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryCard from '../components/CategoryCard';
import ServiceCard from '../components/ServiceCard';
import { CITIES } from '../data/categories';
import { useFixly } from '../context/FixlyContext';

export default function LandingPage() {
  const navigate = useNavigate();
  const { addToCart, categories, services, catalogLoading, catalogError } = useFixly();
  const [selectedDistrict, setSelectedDistrict] = useState('القاهرة - التجمع الخامس');
  const [searchQuery, setSearchQuery] = useState('');

  const featuredServices = services.filter((s) => s.featured).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/services/ac?q=${encodeURIComponent(q)}` : '/services/ac');
  };

  const handleQuickBook = (service) => {
    addToCart(service);
    navigate('/booking');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-surface to-white pt-10 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Right Content (RTL Start) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs sm:text-sm font-bold text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span>أكثر من 250 فني جاهز لخدمتك الآن في القاهرة والجيزة</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-black text-slate-900 leading-[1.2]">
                  صيانة بيتك <span className="text-primary">بأسعار واضحة</span> وبضمان حقيقي
                </h1>

                <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl">
                  أفضل الفنيين المعتمدين والمفحوصين أمنياً بين يديك. حجز فوري في أقل من دقيقة وبدون أي رسوم خفية أو مفاجآت عند الدفع.
                </p>

                {/* Search Box */}
                <form
                  onSubmit={handleSearch}
                  className="bg-white p-2.5 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
                >
                  <div className="flex items-center gap-2 px-3 py-2 sm:border-l border-slate-100 min-w-[200px]">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-700 focus:outline-none"
                      aria-label="المدينة والحي"
                    >
                      {CITIES.flatMap((c) =>
                        c.districts.map((d) => (
                          <option key={`${c.id}-${d}`} value={`${c.name} - ${d}`}>
                            {c.name} - {d}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div className="flex-1 flex items-center gap-2 px-3 py-2">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث عن خدمة، عطل، أو فني... مثل: تنظيف مكيف"
                      className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-sm px-6 py-3 rounded-xl transition shadow-sm shadow-primary/25 shrink-0"
                  >
                    <span>ابحث الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </form>

                {/* Trust Pills */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1 text-xs sm:text-sm font-semibold text-slate-600">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                    <span>أسعار ثابتة ومعلنة مسبقاً</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-accent" />
                    <span>فنيون معتمدون ومفحوصون</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>ضمان 30 يوماً على الصيانة</span>
                  </div>
                </div>
              </div>

              {/* Left Visual Card (RTL End) */}
              <div className="lg:col-span-5">
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 shadow-2xl shadow-slate-300/60 aspect-[4/4.2]">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"
                    alt="فني فيكسلي المعتمد"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-primary-subtle text-primary flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400 font-semibold">اعتماد الجودة المهنية</p>
                      <p className="text-xs sm:text-sm font-extrabold text-slate-900">فنيون مرخصون 100%</p>
                    </div>
                  </div>

                  {/* Bottom Floating Card */}
                  <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur rounded-2xl p-4 shadow-lg flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400 font-semibold">متوسط زمن الوصول</p>
                        <p className="text-sm sm:text-base font-black text-slate-900 tabular-nums">
                          28 دقيقة داخل المدينة
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-extrabold tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-14 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold mb-2">
                  خدمات فيكسلي الشاملة
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                  تصفح حسب فئة الخدمة
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  اختر المجال المناسب ودع خبراءنا المعتمدين يعتنون بكل التفاصيل
                </p>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500">
                +12 فئة متخصصة متوفرة <span className="text-accent mx-1">•</span> ضمان جودة موثق
              </p>
            </div>

            {catalogError && (
              <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold px-4 py-3 rounded-xl">
                {catalogError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {catalogLoading
                ? [1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-52 rounded-2xl bg-slate-100 animate-pulse" />
                  ))
                : categories.map((category) => (
                    <CategoryCard key={category.id} category={category} />
                  ))}
            </div>
          </div>
        </section>

        {/* Featured Services */}
        <section className="py-14 bg-surface-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
                  <span>الأكثر طلباً هذا الأسبوع</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" />
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  الخدمات اليومية الأكثر حجزاً وتقييماً من قبل آلاف العائلات
                </p>
              </div>
              <Link
                to="/services/ac"
                className="inline-flex items-center gap-1.5 text-sm font-extrabold text-primary hover:text-primary-hover"
              >
                <span>عرض جميع الخدمات ({services.length})</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  actionLabel="احجز الخدمة"
                  onQuickBook={handleQuickBook}
                />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-accent-soft text-accent-hover text-xs font-bold mb-3">
                سهل وسريع
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                كيف تطلب خدمتك في 3 خطوات بسيطة؟
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                صممنا تجربة فيكسلي لتنتهي من حجز الصيانة ومتابعة الفني في أقل من 60 ثانية وبضمان شامل
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '1',
                  stepLabel: 'الخطوة الأولى',
                  title: 'اختر الخدمة والمشكلة',
                  desc: 'حدد نوع الخدمة التي تحتاجها، أضف تفاصيل بسيطة أو صورة للعطل، واطلع على السعر الإجمالي الثابت فوراً قبل التأكيد.',
                  note: 'لا توجد أي رسوم كشف مخفية',
                  tone: 'bg-primary',
                  icon: Wrench,
                },
                {
                  num: '2',
                  stepLabel: 'الخطوة الثانية',
                  title: 'حدد الموعد المناسب',
                  desc: 'اختر اليوم والفترة الزمنية التي تناسب جدول يومك. ندعم الطلب الفوري خلال ساعتين أو الحجز المجدول للأيام القادمة.',
                  note: 'خدمة صيانة طارئة متاحة 24/7',
                  tone: 'bg-accent',
                  icon: CalendarClock,
                },
                {
                  num: '3',
                  stepLabel: 'الخطوة الثالثة',
                  title: 'تتبع الفني واستلم الضمان',
                  desc: 'تتبع وصول الفني لحظة بلحظة، ادفع إلكترونياً أو نقداً بعد رضاك عن العمل، واستلم فاتورة وضمان 30 يوماً.',
                  note: 'إعادة صيانة مجانية إن لم تكن راضياً',
                  tone: 'bg-primary',
                  icon: ShieldCheck,
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="bg-surface-muted border border-slate-100 rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl ${item.tone} text-white font-black text-lg flex items-center justify-center mb-4 tabular-nums`}
                    >
                      {item.num}
                    </div>
                    <p className="text-xs font-bold text-primary mb-1">{item.stepLabel}</p>
                    <h3 className="text-lg font-extrabold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="bg-white border border-slate-100 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-700 flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{item.note}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Trust Stats Strip */}
            <div className="mt-8 bg-surface-muted border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">وعد فيكسلي للراحة والأمان</h4>
                  <p className="text-xs sm:text-sm text-slate-500">
                    فريق خدمة العملاء متصل معك حتى إتمام أعمال الصيانة وإغلاق الفاتورة بالكامل.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8 shrink-0">
                <div className="text-center">
                  <p className="text-2xl font-black text-primary tabular-nums">98.4%</p>
                  <p className="text-xs text-slate-500">نسبة الرضا</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div className="text-center">
                  <p className="text-2xl font-black text-accent tabular-nums">+35,000</p>
                  <p className="text-xs text-slate-500">طلب مكتمل</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Blue CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-l from-primary-dark to-primary rounded-3xl p-8 sm:p-12 text-center text-white shadow-xl shadow-primary/20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>خصم 100 ج.م على حجزك الأول باستخدام الكود FIX15</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black mb-3">
              جاهز لتجربة صيانة منزلية بدون أي عناء؟
            </h2>
            <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto mb-7">
              احجز فنيّك المحترف الآن خلال دقيقة واحدة، وتمتع بمنزل مريح وصيانة تدوم بضمان فيكسلي الذهبي.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-extrabold px-7 py-3.5 rounded-xl shadow-lg shadow-accent/30 transition"
              >
                <span>احجز فنيّك الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <a
                href="tel:800123"
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold px-6 py-3.5 rounded-xl transition tabular-nums"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>FIXLY-800-123</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
