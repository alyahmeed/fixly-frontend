import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  FileText,
  Headphones,
  Phone,
  PlayCircle,
  RotateCcw,
  Snowflake,
  Star,
  Wrench,
  Zap,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatusStepper from '../components/StatusStepper';
import OrderCard from '../components/OrderCard';
import RatingForm from '../components/RatingForm';
import { useFixly } from '../context/FixlyContext';

const FILTER_TABS = [
  { key: 'all', label: 'الكل' },
  { key: 'active', label: 'قيد التنفيذ' },
  { key: 'completed', label: 'مكتملة' },
];

const CAT_ICON = {
  ac: Snowflake,
  plumbing: Wrench,
  electricity: Zap,
};

export default function MyOrdersPage() {
  const { bookings, technicians, advanceOrderStatus, submitRating, resetDemoData } = useFixly();
  const [filter, setFilter] = useState('all');
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const filteredBookings = useMemo(() => {
    if (filter === 'active') return bookings.filter((b) => b.status !== 'completed');
    if (filter === 'completed') return bookings.filter((b) => b.status === 'completed');
    return bookings;
  }, [bookings, filter]);

  const activeOrder = useMemo(() => {
    if (selectedOrderId) {
      const found = filteredBookings.find((b) => b.id === selectedOrderId);
      if (found) return found;
    }
    return filteredBookings[0] || null;
  }, [filteredBookings, selectedOrderId]);

  const otherOrders = useMemo(
    () => filteredBookings.filter((b) => b.id !== activeOrder?.id),
    [filteredBookings, activeOrder]
  );

  const assignedTech = activeOrder
    ? technicians.find((t) => t.id === activeOrder.technicianId)
    : null;

  const ActiveIcon = activeOrder ? CAT_ICON[activeOrder.category] || Wrench : Wrench;

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>سجل الصيانة والمتابعة</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">طلباتي</h1>
            <p className="text-sm text-slate-500 mt-1">
              تابع حالة طلبات الصيانة الحالية والسابقة وقم بتقييم الخدمة
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 gap-1">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition ${
                    filter === tab.key
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 hover:text-primary transition"
              title="إعادة ضبط بيانات العرض التجريبية"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة ضبط</span>
            </button>
          </div>
        </div>

        {/* Expanded Active Order Card */}
        {activeOrder ? (
          <section className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
            {/* Top Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-lg sm:text-xl font-black text-slate-900 tabular-nums" dir="ltr">
                  #{activeOrder.id}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {activeOrder.dateLabel}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold">
                  <ActiveIcon className="w-3.5 h-3.5" />
                  {activeOrder.categoryName}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    activeOrder.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-accent-soft text-accent-hover'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {activeOrder.status === 'completed' ? 'مكتمل' : 'جاري المتابعة'}
                </span>
                {activeOrder.status !== 'completed' && (
                  <button
                    type="button"
                    onClick={() => advanceOrderStatus(activeOrder.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent text-white text-xs font-bold hover:bg-accent-hover transition"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>تقدم بالحالة</span>
                  </button>
                )}
              </div>
            </div>

            {/* Stepper */}
            <StatusStepper
              currentStatus={activeOrder.status}
              stepTimestamps={activeOrder.stepTimestamps}
            />

            {/* Details Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Technician + Rating (Right) */}
              <div className="lg:col-span-7 space-y-5">
                {assignedTech ? (
                  <div className="bg-surface-muted border border-slate-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={assignedTech.avatar}
                        alt={assignedTech.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-base font-extrabold text-slate-900">
                            {assignedTech.name}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-primary" />
                        </div>
                        <p className="text-xs text-slate-500">{assignedTech.specialty}</p>
                        <div className="flex items-center gap-1 text-xs font-bold text-slate-700 mt-1 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{assignedTech.rating}</span>
                          <span className="text-slate-400 font-normal">
                            ({assignedTech.reviewsCount} تقييم)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${assignedTech.phone}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-primary hover:border-primary transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>اتصال</span>
                      </a>
                      <Link
                        to={`/confirmation/${activeOrder.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-slate-300 transition"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>التفاصيل</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="bg-primary-subtle/50 border border-primary/15 rounded-2xl p-4 flex items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm font-bold text-slate-700">
                      لم يتم تعيين فني بعد لهذا الطلب.
                    </p>
                    <Link
                      to="/admin/orders"
                      className="text-xs font-extrabold text-primary hover:underline shrink-0"
                    >
                      تعيين من لوحة الإدارة
                    </Link>
                  </div>
                )}

                {activeOrder.status === 'completed' ? (
                  <RatingForm
                    key={activeOrder.id}
                    existingRating={activeOrder.rating}
                    onSubmit={(stars, comment) => submitRating(activeOrder.id, stars, comment)}
                  />
                ) : (
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs sm:text-sm text-slate-500">
                    سيتاح تقييم الخدمة وإصدار الفاتورة النهائية فور اكتمال تنفيذ الزيارة.
                  </div>
                )}
              </div>

              {/* Invoice Box (Left) */}
              <div className="lg:col-span-5 bg-surface-muted border border-slate-100 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/70">
                  <h3 className="text-base font-extrabold text-slate-900">تفاصيل الفاتورة النهائية</h3>
                  <FileText className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm">
                  {activeOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <span className="text-slate-700">
                        {item.title} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                      </span>
                      <span className="font-bold text-slate-900 tabular-nums shrink-0">
                        {item.unitPrice * item.quantity} ج.م
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-slate-600">
                    <span>رسوم الانتقال والفحص</span>
                    <span className="font-bold text-primary">مجاناً</span>
                  </div>
                  {activeOrder.discount > 0 && (
                    <div className="flex items-center justify-between bg-accent-soft/60 text-accent-hover px-3 py-2 rounded-xl text-xs font-bold">
                      <span>خصم كوبون {activeOrder.promoCode}</span>
                      <span className="tabular-nums">-{activeOrder.discount} ج.م</span>
                    </div>
                  )}
                </div>

                <div className="bg-white border border-slate-200/70 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {activeOrder.status === 'completed'
                        ? 'الإجمالي النهائي المدفوع'
                        : 'الإجمالي المستحق'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{activeOrder.paymentLabel}</p>
                  </div>
                  <span className="text-2xl font-black text-primary tabular-nums">
                    {activeOrder.total} ج.م
                  </span>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center text-sm text-slate-500">
            لا توجد طلبات في هذا التصنيف حالياً.
          </div>
        )}

        {/* Other Orders List */}
        {otherOrders.length > 0 && (
          <section className="space-y-3">
            {otherOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                isSelected={order.id === activeOrder?.id}
                onSelect={setSelectedOrderId}
              />
            ))}
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
