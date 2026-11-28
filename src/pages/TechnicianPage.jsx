import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Car,
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  LogOut,
  MapPin,
  Phone,
  RefreshCw,
  Snowflake,
  Star,
  User,
  Wrench,
} from 'lucide-react';
import { useFixly } from '../context/FixlyContext';
import { techniciansApi } from '../services/techniciansApi';

const TECH_VISIT_STEPS = [
  { key: 'assigned', label: 'تم التعيين', next: 'on_the_way', cta: 'في الطريق للعميل' },
  { key: 'on_the_way', label: 'بالطريق', next: 'in_progress', cta: 'بدء تنفيذ الصيانة' },
  { key: 'in_progress', label: 'التنفيذ', next: 'completed', cta: 'إتمام الزيارة والتحصيل' },
  { key: 'completed', label: 'مكتملة', next: null, cta: 'تم إتمام الزيارة' },
];

export default function TechnicianPage() {
  const { user, logout } = useFixly();
  const navigate = useNavigate();

  const [visits, setVisits] = useState([]);
  const [selectedVisitId, setSelectedVisitId] = useState(null);
  const [filter, setFilter] = useState('active');
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  const loadVisits = async () => {
    setLoading(true);
    setError('');
    try {
      const list = await techniciansApi.getAssignedVisits();
      setVisits(list);
    } catch (err) {
      setError(err.message || 'تعذر تحميل الزيارات المسندة');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVisits();
  }, []);

  const filteredVisits = useMemo(() => {
    if (filter === 'active') {
      return visits.filter((v) => !['completed', 'cancelled'].includes(v.status));
    }
    if (filter === 'completed') {
      return visits.filter((v) => v.status === 'completed');
    }
    return visits;
  }, [visits, filter]);

  const activeVisit = useMemo(() => {
    if (selectedVisitId) {
      const found = filteredVisits.find((v) => v._id === selectedVisitId);
      if (found) return found;
    }
    return filteredVisits[0] || null;
  }, [filteredVisits, selectedVisitId]);

  const otherVisits = useMemo(
    () => filteredVisits.filter((v) => v._id !== activeVisit?._id),
    [filteredVisits, activeVisit]
  );

  const currentStep = useMemo(() => {
    if (!activeVisit) return TECH_VISIT_STEPS[0];
    return TECH_VISIT_STEPS.find((s) => s.key === activeVisit.status) || TECH_VISIT_STEPS[0];
  }, [activeVisit]);

  const currentStepIdx = TECH_VISIT_STEPS.findIndex((s) => s.key === currentStep.key);

  const handleAdvanceStatus = async () => {
    if (!activeVisit || !currentStep.next || updating) return;
    setUpdating(true);
    setError('');
    try {
      const updated = await techniciansApi.updateVisitStatus(activeVisit._id, currentStep.next);
      setVisits((prev) => prev.map((v) => (v._id === updated._id ? updated : v)));
    } catch (err) {
      setError(err.message || 'تعذر تحديث حالة الزيارة');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center pb-12">
      <div className="w-full max-w-md bg-surface-muted min-h-screen shadow-xl border-x border-slate-200 flex flex-col">
        {/* Header */}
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

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadVisits}
              className="p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:text-primary"
              aria-label="تحديث الزيارات"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-xl transition"
            >
              <LogOut className="w-4 h-4" />
              <span>خروج</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-5">
          <section className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-xl font-black text-slate-900">مرحباً {user?.name} 👋</h1>
                <p className="text-xs text-slate-400 mt-1">{user?.specialty || 'فني معتمد'}</p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 text-xs font-black tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{user?.rating || 4.9}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-surface-muted rounded-2xl p-3 text-center">
                <p className="text-lg font-black text-slate-900 tabular-nums">{visits.length}</p>
                <p className="text-[11px] text-slate-500">إجمالي الزيارات المسندة</p>
              </div>
              <div className="bg-surface-muted rounded-2xl p-3 text-center">
                <p className="text-lg font-black text-emerald-600 tabular-nums">
                  {visits.filter((v) => v.status === 'completed').length}
                </p>
                <p className="text-[11px] text-slate-500">زيارات مكتملة</p>
              </div>
            </div>
          </section>

          {/* Filter Tabs */}
          <div className="grid grid-cols-3 bg-white border border-slate-200 rounded-2xl p-1 gap-1">
            {[
              { key: 'active', label: 'النشطة' },
              { key: 'completed', label: 'المكتملة' },
              { key: 'all', label: 'الكل' },
            ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setFilter(t.key)}
                className={`py-2 rounded-xl text-xs font-extrabold transition ${
                  filter === t.key ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-4 py-3 rounded-2xl">
              {error}
            </div>
          )}

          {loading ? (
            <div className="bg-white rounded-3xl border border-slate-100 p-12 flex flex-col items-center gap-3 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm font-bold">جاري تحميل زياراتك...</p>
            </div>
          ) : activeVisit ? (
            <section className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-md">
              <div className="bg-accent text-white px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-extrabold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  الزيارة قيد المتابعة
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-black tabular-nums" dir="ltr">
                  #{activeVisit.orderNumber}
                </span>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                      <Snowflake className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-sm font-extrabold text-slate-900">
                        {activeVisit.services?.map((s) => s.name).join(' + ')}
                      </h2>
                      <p className="text-xs text-accent font-bold flex items-center gap-1 mt-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {activeVisit.date} • {activeVisit.timeSlot}
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-primary-subtle text-primary text-xs font-black tabular-nums shrink-0">
                    {activeVisit.total} ج.م
                  </span>
                </div>

                <div className="bg-surface-muted rounded-2xl p-3.5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-extrabold text-slate-900">
                        {activeVisit.customer?.name}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {activeVisit.paymentMethod === 'card' ? 'بطاقة إلكترونية' : 'نقداً بعد الخدمة'}
                      </p>
                    </div>
                    <a
                      href={`tel:${activeVisit.phone}`}
                      className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center"
                      aria-label="اتصال بالعميل"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-600 flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>{activeVisit.address}</span>
                  </p>

                  {activeVisit.note && (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900">
                      <p className="font-extrabold flex items-center gap-1 mb-1">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        ملاحظات العميل:
                      </p>
                      <p>"{activeVisit.note}"</p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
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
                          <span className="text-[11px] font-bold text-slate-700">{step.label}</span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={!currentStep.next || updating}
                    onClick={handleAdvanceStatus}
                    className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover disabled:bg-emerald-600 text-white font-extrabold text-sm shadow-md transition"
                  >
                    {updating ? 'جاري التحديث...' : currentStep.cta}
                  </button>
                </div>
              </div>
            </section>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 p-10 text-center text-sm text-slate-500">
              لا توجد زيارات في هذا التصنيف حالياً.
            </div>
          )}

          {otherVisits.length > 0 && (
            <section className="space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-primary" />
                <span>زيارات أخرى ({otherVisits.length})</span>
              </h3>
              {otherVisits.map((visit) => (
                <div
                  key={visit._id}
                  onClick={() => setSelectedVisitId(visit._id)}
                  className="bg-white rounded-2xl border border-slate-100 hover:border-primary/40 cursor-pointer p-4 shadow-sm flex items-center justify-between gap-3 transition"
                >
                  <div>
                    <p className="text-xs font-black text-primary tabular-nums" dir="ltr">
                      #{visit.orderNumber}
                    </p>
                    <p className="text-xs font-bold text-slate-900">
                      {visit.services?.map((s) => s.name).join(' + ')}
                    </p>
                    <p className="text-[11px] text-slate-400">{visit.date}</p>
                  </div>
                  <Link
                    to={`/confirmation/${visit.orderNumber}`}
                    onClick={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 rounded-xl bg-primary-subtle text-primary text-xs font-bold shrink-0"
                  >
                    التفاصيل
                  </Link>
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
