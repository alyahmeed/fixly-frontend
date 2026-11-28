import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BadgeCheck,
  Calendar,
  CheckCircle2,
  FileText,
  Loader2,
  Phone,
  Star,
  Wrench,
  XCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatusStepper from '../components/StatusStepper';
import OrderCard from '../components/OrderCard';
import RatingForm from '../components/RatingForm';
import { bookingsApi } from '../services/bookingsApi';

const FILTER_TABS = [
  { key: 'all', label: 'الكل' },
  { key: 'active', label: 'قيد التنفيذ' },
  { key: 'completed', label: 'مكتملة' },
];

export default function MyOrdersPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const loadBookings = async () => {
    setLoading(true);
    setError('');
    try {
      const list = await bookingsApi.getMyBookings();
      setBookings(list);
    } catch (err) {
      setError(err.message || 'تعذر تحميل طلباتك');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const filteredBookings = useMemo(() => {
    if (filter === 'active') {
      return bookings.filter((b) => !['completed', 'cancelled'].includes(b.status));
    }
    if (filter === 'completed') {
      return bookings.filter((b) => b.status === 'completed');
    }
    return bookings;
  }, [bookings, filter]);

  const activeOrder = useMemo(() => {
    if (selectedOrderId) {
      const found = filteredBookings.find((b) => b._id === selectedOrderId);
      if (found) return found;
    }
    return filteredBookings[0] || null;
  }, [filteredBookings, selectedOrderId]);

  const otherOrders = useMemo(
    () => filteredBookings.filter((b) => b._id !== activeOrder?._id),
    [filteredBookings, activeOrder]
  );

  const handleCancelOrder = async (orderId) => {
    setCancelling(true);
    setError('');
    try {
      const updated = await bookingsApi.cancelBooking(orderId);
      setBookings((prev) =>
        prev.map((b) =>
          b._id === orderId
            ? { ...b, status: updated.status, stepTimestamps: updated.stepTimestamps }
            : b
        )
      );
    } catch (err) {
      setError(err.message || 'تعذر إلغاء الطلب');
    } finally {
      setCancelling(false);
    }
  };

  const handleReviewSubmit = async (orderId, stars, comment) => {
    const review = await bookingsApi.createReview(orderId, { stars, comment });
    setBookings((prev) =>
      prev.map((b) => (b._id === orderId ? { ...b, review } : b))
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>سجل الصيانة والمتابعة</span>
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">طلباتي</h1>
            <p className="text-sm text-slate-500 mt-1">
              تابع حالة طلبات الصيانة الخاصة بك وقم بتقييم الخدمة بعد الاكتمال
            </p>
          </div>

          <div className="inline-flex bg-white border border-slate-200 rounded-xl p-1 gap-1 self-start">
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
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold px-4 py-3 rounded-2xl">
            {error}
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-16 flex flex-col items-center gap-3 text-slate-500">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm font-bold">جاري تحميل طلباتك...</p>
          </div>
        ) : activeOrder ? (
          <section className="bg-white border border-slate-100 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-lg sm:text-xl font-black text-slate-900 tabular-nums" dir="ltr">
                  #{activeOrder.orderNumber}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {activeOrder.date} • {activeOrder.timeSlot}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    activeOrder.status === 'completed'
                      ? 'bg-emerald-50 text-emerald-700'
                      : activeOrder.status === 'cancelled'
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-accent-soft text-accent-hover'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {activeOrder.status === 'completed'
                    ? 'مكتمل'
                    : activeOrder.status === 'cancelled'
                    ? 'ملغى'
                    : 'جاري المتابعة'}
                </span>
                {['pending', 'assigned'].includes(activeOrder.status) && (
                  <button
                    type="button"
                    disabled={cancelling}
                    onClick={() => handleCancelOrder(activeOrder._id)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>إلغاء الطلب</span>
                  </button>
                )}
              </div>
            </div>

            <StatusStepper
              currentStatus={activeOrder.status}
              stepTimestamps={activeOrder.stepTimestamps}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-5">
                {activeOrder.technician ? (
                  <div className="bg-surface-muted border border-slate-100 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="text-base font-extrabold text-slate-900">
                          {activeOrder.technician.name}
                        </h3>
                        <BadgeCheck className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-xs text-slate-500">
                        {activeOrder.technician.specialty || 'فني معتمد'}
                      </p>
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-700 mt-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{activeOrder.technician.rating || 4.9}</span>
                      </div>
                    </div>

                    <a
                      href={`tel:${activeOrder.technician.phone}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-primary hover:border-primary transition self-start"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>اتصال بالفني</span>
                    </a>
                  </div>
                ) : (
                  <div className="bg-primary-subtle/50 border border-primary/15 rounded-2xl p-4 text-xs sm:text-sm font-bold text-slate-700">
                    طلبك قيد المراجعة وسيتم تعيين أقرب فني معتمد قريباً.
                  </div>
                )}

                {activeOrder.status === 'completed' ? (
                  <RatingForm
                    key={activeOrder._id}
                    existingRating={activeOrder.review}
                    onSubmit={(stars, comment) => handleReviewSubmit(activeOrder._id, stars, comment)}
                  />
                ) : (
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs sm:text-sm text-slate-500">
                    سيتاح تقييم الخدمة فور اكتمال تنفيذ الزيارة.
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 bg-surface-muted border border-slate-100 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/70">
                  <h3 className="text-base font-extrabold text-slate-900">تفاصيل الفاتورة</h3>
                  <FileText className="w-5 h-5 text-primary" />
                </div>

                <div className="space-y-2.5 text-xs sm:text-sm">
                  {(activeOrder.services || []).map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2">
                      <span className="text-slate-700">
                        {item.name} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                      </span>
                      <span className="font-bold text-slate-900 tabular-nums shrink-0">
                        {item.price * item.quantity} ج.م
                      </span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-slate-600">
                    <span>رسوم الانتقال والفحص</span>
                    <span className="font-bold text-primary">مجاناً</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200/70 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {activeOrder.status === 'completed'
                        ? 'الإجمالي النهائي المدفوع'
                        : 'الإجمالي المستحق'}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {activeOrder.paymentMethod === 'card'
                        ? 'بطاقة إلكترونية / ميزة'
                        : 'نقداً بعد إتمام الخدمة'}
                    </p>
                  </div>
                  <span className="text-2xl font-black text-primary tabular-nums">
                    {activeOrder.total} ج.م
                  </span>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-100 p-12 text-center space-y-4">
            <Wrench className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-base font-bold text-slate-700">لا توجد لديك طلبات صيانة حتى الآن</p>
            <Link
              to="/services/ac"
              className="inline-block bg-primary text-white text-sm font-bold px-6 py-3 rounded-xl"
            >
              احجز خدمتك الأولى الآن
            </Link>
          </div>
        )}

        {otherOrders.length > 0 && (
          <section className="space-y-3">
            {otherOrders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                isSelected={order._id === activeOrder?._id}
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
