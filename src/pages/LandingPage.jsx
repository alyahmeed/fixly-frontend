import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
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
import RevealSection from '../components/RevealSection';
import TaglineReveal from '../components/TaglineReveal';
import { CITIES } from '../data/categories';
import { useFixly } from '../context/FixlyContext';

const FAQ_ITEMS = [
  {
    q: 'هل الأسعار المعروضة نهائية أم توجد رسوم كشف إضافية؟',
    a: 'جميع الأسعار الموضحة على فيكسلي ثابتة ومعلنة مسبقاً. رسوم الانتقال والفحص مجانية تماماً عند إتمام طلب الخدمة، ولن تدفع أي مبالغ إضافية دون موافقتك المسبقة.',
  },
  {
    q: 'متى أدفع قيمة الخدمة؟',
    a: 'لا تدفع شيئاً عند الحجز. يتم الدفع نقداً أو بالبطاقة فقط بعد انتهاء الفني من العمل وتجربة الجهاز والاطمئنان لرضاك الكامل.',
  },
  {
    q: 'ماذا يشمل ضمان فيكسلي لمدة 30 يوماً؟',
    a: 'إذا تكررت نفس المشكلة أو ظهرت أي ملاحظة على جودة الصيانة خلال 30 يوماً من تاريخ الفاتورة، نرسل لك الفني لإعادة الفحص والإصلاح مجاناً بالكامل.',
  },
  {
    q: 'هل الفنيون معتمدون ومفحوصون؟',
    a: 'نعم، يخضع كل فني في شبكة فيكسلي لاختبارات فنية ومهنية دقيقة وفحص أمني شامل قبل تفعيل حسابه لاستقبال الطلبات.',
  },
  {
    q: 'هل يمكنني إلغاء الطلب أو تعديل الموعد؟',
    a: 'يمكنك إلغاء الطلب مجاناً من صفحة «طلباتي» في أي وقت قبل بدء تنفيذ الزيارة دون أي غرامات.',
  },
  {
    q: 'ما المناطق المتاح بها الخدمة حالياً؟',
    a: 'نخدم حالياً أحياء القاهرة الكبرى والجيزة والإسكندرية، بمتوسط زمن وصول 28 دقيقة للطلبات الفورية.',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { addToCart, categories, services, catalogLoading, catalogError } = useFixly();
  const [selectedDistrict, setSelectedDistrict] = useState('القاهرة • التجمع الخامس');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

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

      <main id="main-content" className="flex-1">
        {/* Hero Section (Flat Surface, B4 & B5) */}
        <section className="bg-surface pt-10 pb-16 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Right Content (RTL Start) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 caption-3 text-slate-700">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span>أكثر من 250 فني جاهز لخدمتك الآن في القاهرة والجيزة</span>
                </div>

                <h1 className="heading-1 max-w-[680px]">
                  <span className="bg-gradient-to-l from-slate-900 to-slate-600 bg-clip-text text-transparent">
                    صيانة بيتك
                  </span>{' '}
                  <span className="text-primary">بأسعار واضحة</span>
                  <br />
                  <span className="bg-gradient-to-l from-slate-900 to-slate-600 bg-clip-text text-transparent">
                    وبضمان حقيقي
                  </span>
                </h1>

                <p className="body-3 sm:title-2 text-slate-600 max-w-[680px]">
                  أفضل الفنيين المعتمدين والمفحوصين أمنياً بين يديك. حجز فوري في أقل من دقيقة وبدون أي رسوم خفية أو مفاجآت عند الدفع.
                </p>

                {/* Search Box */}
                <form
                  onSubmit={handleSearch}
                  className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
                >
                  <div className="flex items-center gap-2 px-3 py-2 min-w-[200px]">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full bg-transparent body-4 text-slate-700 focus:outline-none"
                      aria-label="المدينة والحي"
                    >
                      {CITIES.flatMap((c) =>
                        c.districts.map((d) => (
                          <option key={`${c.id}-${d}`} value={`${c.name} • ${d}`}>
                            {c.name} • {d}
                          </option>
                        ))
                      )}
                    </select>
                  </div>

                  <div className="flex-1 flex items-center gap-2 px-3 py-2 border-t sm:border-t-0 sm:border-r border-slate-100">
                    <Search className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث عن خدمة، عطل، أو فني... مثل: تنظيف مكيف"
                      className="w-full bg-transparent body-5 text-slate-800 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-motion inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white button-sm px-6 py-3 rounded-xl shrink-0"
                  >
                    <span>ابحث الآن</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </form>

                {/* Trust Pills */}
                <div className="flex flex-wrap items-center gap-5 pt-1 body-5 text-slate-600">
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
                <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-200 aspect-[4/4.2]">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80"
                    alt="فني فيكسلي المعتمد أثناء صيانة المكيف"
                    className="w-full h-full object-cover opacity-90"
                  />

                  {/* Top Floating Badge (Nested radius: 24 - 16 = 8px -> rounded-xl) */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-xl px-4 py-2.5 border border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-subtle text-primary flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="caption-4 text-slate-400">اعتماد الجودة المهنية</p>
                      <p className="body-4 text-slate-900">فنيون مرخصون 100%</p>
                    </div>
                  </div>

                  {/* Bottom Floating Card */}
                  <div className="absolute bottom-4 inset-x-4 bg-white/95 backdrop-blur rounded-xl p-4 border border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="caption-4 text-slate-400">متوسط زمن الوصول</p>
                        <p className="title-3 text-slate-900 tabular-nums">
                          28 دقيقة داخل المدينة
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 caption-3 tabular-nums">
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
        <section className="py-16 bg-white">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary-subtle text-primary caption-3 mb-2">
                  خدمات فيكسلي الشاملة
                </span>
                <h2 className="heading-3 text-slate-900">تصفح حسب فئة الخدمة</h2>
                <p className="body-5 text-slate-500 mt-1">
                  اختر المجال المناسب ودع خبراءنا المعتمدين يعتنون بكل التفاصيل
                </p>
              </div>
              <p className="body-5 text-slate-500">
                12 فئة متخصصة متوفرة <span className="text-accent mx-1">•</span> ضمان جودة موثق
              </p>
            </div>

            {catalogError && (
              <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-700 body-4 px-4 py-3 rounded-xl">
                {catalogError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {catalogLoading
                ? [1, 2, 3, 4].map((n) => (
                    <div key={n} className="h-52 rounded-2xl bg-slate-100 animate-pulse" />
                  ))
                : categories.map((category) => (
                    <CategoryCard key={category.id} category={category} />
                  ))}
            </div>
          </RevealSection>
        </section>

        {/* Featured Services */}
        <section className="py-16 bg-surface-muted border-y border-slate-100">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="heading-3 text-slate-900 flex items-center gap-2">
                  <span>الأكثر طلباً هذا الأسبوع</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" />
                </h2>
                <p className="body-5 text-slate-500 mt-1">
                  الخدمات اليومية الأكثر حجزاً وتقييماً من قبل آلاف العائلات
                </p>
              </div>
              <Link
                to="/services/ac"
                className="inline-flex items-center gap-1.5 body-4 text-primary hover:text-primary-hover"
              >
                <span>عرض جميع الخدمات ({services.length})</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  actionLabel="احجز الخدمة"
                  onQuickBook={handleQuickBook}
                />
              ))}
            </div>
          </RevealSection>
        </section>

        {/* Mandatory Tagline Reveal Section (B11) */}
        <TaglineReveal text="لا رسوم كشف مفاجئة ولا تأخير في المواعيد، فنيون معتمدون يصلون إليك بأسعار ثابتة وضمان حقيقي لمدة ثلاثين يوماً" />

        {/* How It Works */}
        <section className="py-16 bg-white">
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-[680px] mx-auto mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-accent-soft text-accent-hover caption-3 mb-3">
                سهل وسريع
              </span>
              <h2 className="heading-3 text-slate-900">كيف تطلب خدمتك في 3 خطوات بسيطة؟</h2>
              <p className="body-5 text-slate-500 mt-2">
                صممنا تجربة فيكسلي لتنتهي من حجز الصيانة ومتابعة الفني في أقل من 60 ثانية وبضمان شامل
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  num: '1',
                  stepLabel: 'الخطوة الأولى',
                  title: 'اختر الخدمة والمشكلة',
                  desc: 'حدد نوع الخدمة التي تحتاجها، أضف تفاصيل بسيطة للعطل، واطلع على السعر الإجمالي الثابت فوراً قبل التأكيد.',
                  note: 'لا توجد أي رسوم كشف مخفية',
                  tone: 'bg-primary',
                  icon: Wrench,
                },
                {
                  num: '2',
                  stepLabel: 'الخطوة الثانية',
                  title: 'حدد الموعد المناسب',
                  desc: 'اختر اليوم والفترة الزمنية التي تناسب جدول يومك. ندعم الطلب الفوري خلال ساعتين أو الحجز المجدول للأيام القادمة.',
                  note: 'خدمة صيانة متاحة طوال الأسبوع',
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
                <article
                  key={item.num}
                  className="bg-surface-muted border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div
                      className={`w-11 h-11 rounded-xl ${item.tone} text-white title-2 flex items-center justify-center mb-4 tabular-nums`}
                    >
                      {item.num}
                    </div>
                    <p className="caption-3 text-primary mb-1">{item.stepLabel}</p>
                    <h3 className="title-2 font-semibold text-slate-900 mb-2">{item.title}</h3>
                    <p className="body-6 text-slate-500">{item.desc}</p>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-xl px-3.5 py-2.5 caption-3 text-slate-700 flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-primary shrink-0" />
                    <span>{item.note}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Trust Stats Strip */}
            <div className="mt-8 bg-surface-muted border border-slate-200/80 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="title-3 text-slate-900">وعد فيكسلي للراحة والأمان</h4>
                  <p className="body-6 text-slate-500">
                    فريق خدمة العملاء متصل معك حتى إتمام أعمال الصيانة وإغلاق الفاتورة بالكامل.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-8 shrink-0">
                <div className="text-center">
                  <p className="heading-4 text-primary tabular-nums">98.4%</p>
                  <p className="caption-4 text-slate-500">نسبة الرضا</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div className="text-center">
                  <p className="heading-4 text-accent tabular-nums">35,420+</p>
                  <p className="caption-4 text-slate-500">طلب مكتمل</p>
                </div>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* FAQ Section (A2) */}
        <section className="py-16 bg-surface-muted border-t border-slate-100">
          <RevealSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary-subtle text-primary caption-3 mb-3">
                إجابات واضحة
              </span>
              <h2 className="heading-3 text-slate-900">الأسئلة الشائعة</h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-right flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="title-3 text-slate-900">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'rotate-180 text-primary' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 body-5 text-slate-600 border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </RevealSection>
        </section>

        {/* Bottom CTA Banner (Flat Primary Surface, B4) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          <RevealSection className="bg-primary rounded-3xl p-8 sm:p-12 text-center text-white border border-primary-dark">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 caption-3 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>خصم 100 ج.م على حجزك الأول باستخدام الكود FIX15</span>
            </div>
            <h2 className="heading-2 mb-3">جاهز لتجربة صيانة منزلية بدون أي عناء؟</h2>
            <p className="body-3 text-blue-100 max-w-[680px] mx-auto mb-7">
              احجز فنيّك المحترف الآن خلال دقيقة واحدة، وتمتع بمنزل مريح وصيانة تدوم بضمان فيكسلي الذهبي.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="btn-motion inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white button-md px-7 py-3.5 rounded-xl"
              >
                <span>احجز فنيّك الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <a
                href="tel:800123"
                className="btn-motion inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/25 text-white button-sm px-6 py-3.5 rounded-xl tabular-nums"
                dir="ltr"
              >
                <Phone className="w-4 h-4" />
                <span>FIXLY 800 123</span>
              </a>
            </div>
          </RevealSection>
        </section>
      </main>

      <Footer />
    </div>
  );
}
