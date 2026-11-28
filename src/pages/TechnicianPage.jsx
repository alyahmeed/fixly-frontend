import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Bell,
  Calendar,
  Car,
  CheckCircle2,
  ClipboardList,
  Clock,
  Headphones,
  Map,
  MapPin,
  Navigation,
  Phone,
  Snowflake,
  Star,
  User,
  Wallet,
  Wrench,
  Zap,
} from 'lucide-react';
import { useFixly } from '../context/FixlyContext';

const TECH_VISIT_STEPS = [
  { key: 'confirmed', label: 'الموافقة', cta: 'في الطريق للعميل' },
  { key: 'on_the_way', label: 'بالطريق', cta: 'بدء تنفيذ الصيانة' },
  { key: 'in_progress', label: 'التنفيذ', cta: 'إتمام الزيارة والتحصيل' },
  { key: 'completed', label: 'التحصيل', cta: 'تم إتمام الزيارة' },
];

export default function TechnicianPage() {
  const { bookings, technicians, advanceOrderStatus } = useFixly();
  const [available, setAvailable] = useState(true);
  const [activeTab, setActiveTab] = useState('tasks');

  const tech = technicians[0] || {
    id: 'tech-904',
    code: '#904',
    name: 'م. كريم محمود',
    rating: 4.9,
  };

  // Active visit is the first non-completed order, or fallback to first order
  const activeVisit = useMemo(
    () => bookings.find((b) => b.status !== 'completed') || bookings[0] || null,
    [bookings]
  );

  const upcomingVisits = useMemo(
    () => bookings.filter((b) => b.id !== activeVisit?.id).slice(0, 3),
    [bookings, activeVisit]
  );

  const currentStepIdx = useMemo(() => {
    if (!activeVisit) return 0;
    const idx = TECH_VISIT_STEPS.findIndex((s) => s.key === activeVisit.status);
    return idx === -1 ? 0 : idx;
  }, [activeVisit]);

  const currentCta = TECH_VISIT_STEPS[currentStepIdx]?.cta || 'تحديث الحالة';

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center pb-24">
      {/* Top Switcher Bar for Reviewers */}
      <div className="w-full bg-slate-900 text-slate-300 text-xs py-2 px-4 flex items-center justify-center gap-4">
        <Link to="/" className="hover:text-white font-semibold">
          واجهة العميل
        </Link>
        <span>•</span>
        <Link to="/my-orders" className="hover:text-white font-semibold">
          طلباتي
        </Link>
        <span>•</span>
        <Link to="/admin/orders" className="hover:text-white font-semibold">
          لوحة الإدارة
        </Link>
      </div>

      {/* Mobile App Container */}
      <div className="w-full max-w-md bg-surface-muted min-h-[calc(100vh-36px)] shadow-xl border-x border-slate-200 flex flex-col">
        {/* App Header */}
        <header className="bg-white border-b border-slate-100 px-4 py-3.5 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <span className="text-base font-black text-primary">فيكسلي</span>
            <span className="px-2 py-0.5 rounded-md bg-accent text-white text-[10px] font-black">
              PRO
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAvailable((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                available
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-100 text-slate-500 border border-slate-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  available ? 'bg-emerald-500' : 'bg-slate-400'
                }`}
              />
              <span>{available ? 'متاح للعمل' : 'غير متاح'}</span>
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 relative"
              aria-label="الإشعارات"
            >
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-accent absolute top-2 right-2" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-5">
          {/* Greeting Card */}
          <section className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-black text-slate-900 leading-snug">
                  مرحباً {tech.name} 👋
                </h1>
                <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>الخميس، 24 أكتوبر 2026</span>
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-xl bg-primary-subtle text-primary text-xs font-black tabular-nums">
                كود الفني: {tech.code}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              <div className="bg-surface-muted rounded-2xl p-3 text-center">
                <p className="text-lg font-black text-slate-900 tabular-nums">{bookings.length}</p>
                <p className="text-[11px] text-slate-500">زيارات اليوم</p>
              </div>
              <div className="bg-surface-muted rounded-2xl p-3 text-center">
                <p className="text-sm font-black text-emerald-600">
                  {available ? 'متاح' : 'متوقف'}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">جاهز للعمل</p>
              </div>
              <div className="bg-surface-muted rounded-2xl p-3 text-center">
                <p className="text-lg font-black text-slate-900 flex items-center justify-center gap-1 tabular-nums">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {tech.rating}
                </p>
                <p className="text-[11px] text-slate-500">التقييم العام</p>
              </div>
            </div>
          </section>

          {/* Active Visit Card */}
          {activeVisit && (
            <section className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-md">
              <div className="bg-accent text-white px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  الزيارة الحالية قيد المتابعة
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-black tabular-nums" dir="ltr">
                  #{activeVisit.id}
                </span>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                      <Snowflake className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900 leading-snug">
                        {activeVisit.title}
                      </h2>
                      <p className="text-xs text-accent font-bold flex items-center gap-1 mt-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{activeVisit.timeSlot}</span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-primary-subtle text-primary text-xs font-black tabular-nums shrink-0">
                    {activeVisit.total} ج.م
                  </span>
                </div>

                {/* Customer Info */}
                <div className="bg-surface-muted rounded-2xl p-3.5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-primary">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-slate-900">
                          {activeVisit.customerName}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          عميل مميز • {activeVisit.paymentLabel}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${activeVisit.customerPhone}`}
                        className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center"
                        aria-label="اتصال بالعميل"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                      <Link
                        to={`/confirmation/${activeVisit.id}`}
                        className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center"
                        aria-label="تفاصيل الطلب"
                      >
                        <Navigation className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 flex items-start gap-1.5 leading-relaxed">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{activeVisit.address}</span>
                  </p>

                  {activeVisit.notes && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900 leading-relaxed">
                      <p className="font-extrabold flex items-center gap-1 mb-1">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        ملاحظات العميل والتجهيزات:
                      </p>
                      <p>"{activeVisit.notes}"</p>
                    </div>
                  )}
                </div>

                {/* 4-Step Visit Stepper */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-slate-900">مراحل تنفيذ الزيارة:</span>
                    <span className="font-bold text-primary tabular-nums">
                      المرحلة {currentStepIdx + 1} من {TECH_VISIT_STEPS.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center">
                    {TECH_VISIT_STEPS.map((step, idx) => {
                      const isDone = idx < currentStepIdx;
                      const isCurrent = idx === currentStepIdx;
                      return (
                        <div key={step.key} className="flex flex-col items-center">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center mb-1 ${
                              isDone
                                ? 'bg-primary text-white'
                                : isCurrent
                                ? 'bg-accent text-white shadow-sm'
                                : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : isCurrent ? (
                              <Car className="w-4 h-4" />
                            ) : (
                              <Wrench className="w-4 h-4" />
                            )}
                          </div>
                          <span
                            className={`text-[11px] font-bold ${
                              isCurrent
                                ? 'text-accent'
                                : isDone
                                ? 'text-primary'
                                : 'text-slate-400'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={activeVisit.status === 'completed'}
                    onClick={() => advanceOrderStatus(activeVisit.id)}
                    className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover disabled:bg-emerald-600 text-white font-extrabold text-sm shadow-md shadow-primary/25 transition"
                  >
                    {currentCta}
                  </button>
                  <p className="text-[11px] text-slate-400 text-center">
                    اضغط لتحديث حالتك وإشعار العميل فوراً
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Upcoming Visits */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-primary" />
                <span>باقي زيارات اليوم</span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-600 tabular-nums">
                {upcomingVisits.length} زيارات قادمة
              </span>
            </div>

            {upcomingVisits.map((visit) => (
              <div
                key={visit.id}
                className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">{visit.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">{visit.timeSlot}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-bold shrink-0">
                    {visit.status === 'completed' ? 'مكتملة' : 'مجدولة'}
                  </span>
                </div>

                <div className="bg-surface-muted rounded-xl px-3 py-2 text-[11px] text-slate-600 flex items-center justify-between gap-2">
                  <span>{visit.customerName}</span>
                  <span className="text-slate-400 truncate">{visit.district}</span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <p className="text-xs text-slate-500">
                    الأجر المتوقع:{' '}
                    <strong className="text-primary font-black tabular-nums">{visit.total} ج.م</strong>
                  </p>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/confirmation/${visit.id}`}
                      className="px-3 py-1.5 rounded-xl bg-primary-subtle text-primary text-xs font-bold"
                    >
                      تفاصيل
                    </Link>
                    <Link
                      to="/my-orders"
                      className="px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold"
                    >
                      الخريطة
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Support Banner */}
          <div className="bg-white rounded-2xl border border-slate-100 p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">هل تواجه مشكلة فنية؟</p>
                <p className="text-[11px] text-slate-400">فريق الدعم الفني متواجد لمساعدتك 24/7</p>
              </div>
            </div>
            <a
              href="tel:800123"
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-primary hover:bg-primary-subtle transition"
            >
              طلب دعم
            </a>
          </div>
        </main>

        {/* Bottom Mobile Nav */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 px-4 py-2 grid grid-cols-4 gap-1 z-30">
          {[
            { key: 'tasks', label: 'المهام', icon: ClipboardList },
            { key: 'map', label: 'الخريطة', icon: Map },
            { key: 'wallet', label: 'المحفظة', icon: Wallet },
            { key: 'account', label: 'حسابي', icon: User },
          ].map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`flex flex-col items-center py-1 rounded-xl text-[11px] font-bold transition ${
                activeTab === item.key ? 'text-primary' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <item.icon className="w-5 h-5 mb-0.5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
