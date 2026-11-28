import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FileText,
  Loader2,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  UserCheck,
  XCircle,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatusStepper from '../components/StatusStepper';
import RatingForm from '../components/RatingForm';
import { bookingsApi } from '../services/bookingsApi';
import { useFixly } from '../context/FixlyContext';

export default function ConfirmationPage() {
  const { id } = useParams();
  const { user } = useFixly();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadOrder() {
      setLoading(true);
      setError('');
      try {
        const fetched = await bookingsApi.getBookingById(id);
        if (active) setOrder(fetched);
      } catch (err) {
        if (active) setError(err.message || 'تعذر تحميل تفاصيل الطلب');
      } finally {
        if (active) setLoading(false);
      }
    }
    loadOrder();
    return () => {
      active = false;
    };
  }, [id]);

  const handleCancel = async () => {
    if (!order || actionLoading) return;
    setActionLoading(true);
    try {
      const updated = await bookingsApi.cancelBooking(order._id);
      setOrder((prev) => ({ ...prev, status: updated.status, stepTimestamps: updated.stepTimestamps }));
    } catch (err) {
      setError(err.message || 'تعذر إلغاء الطلب');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReviewSubmit = async (stars, comment) => {
    const review = await bookingsApi.createReview(order._id, { stars, comment });
    setOrder((prev) => ({ ...prev, review }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-muted">
        <Navbar />
        <main className="flex-1 flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-3 text-slate-600">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm font-bold">جاري تحميل تفاصيل الطلب...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-muted">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold px-5 py-4 rounded-2xl">
            {error || 'الطلب غير موجود'}
          </div>
          <Link to="/my-orders" className="inline-block bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm">
            العودة إلى طلباتي
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const assignedTech = order.technician || null;
  const isCompleted = order.status === 'completed';
  const canCancel = user?.role === 'customer' && ['pending', 'assigned'].includes(order.status);
  const title = order.services?.map((s) => s.name).join(' + ') || 'طلب صيانة';

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
                  تم تسجيل الطلب بنجاح
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  طلب رقم <span className="text-primary tabular-nums" dir="ltr">#{order.orderNumber}</span>
                </h1>
                <p className="text-sm text-slate-500 mt-1">{title}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {canCancel && (
                <button
                  type="button"
                  disabled={actionLoading}
                  onClick={handleCancel}
                  className="inline-flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition"
                >
                  <XCircle className="w-4 h-4" />
                  <span>إلغاء الطلب</span>
                </button>
              )}
              <Link
                to="/my-orders"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition"
              >
                <span>الانتقال إلى طلباتي</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-2.5 text-slate-600">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <span>
                <strong className="text-slate-900">الموعد:</strong> {order.date} • {order.timeSlot}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-600">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="truncate">
                <strong className="text-slate-900">العنوان:</strong> {order.address}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                <strong className="text-slate-900">الضمان:</strong> 30 يوم من فيكسلي
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <StatusStepper currentStatus={order.status} stepTimestamps={order.stepTimestamps} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" />
                <span>بيانات الفني المختص</span>
              </h2>

              {assignedTech ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-muted rounded-2xl p-4">
                  <div>
                    <p className="text-base font-extrabold text-slate-900">{assignedTech.name}</p>
                    <p className="text-xs text-slate-500">{assignedTech.specialty || 'فني معتمد'}</p>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-600 mt-1 tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{assignedTech.rating || 4.9}</span>
                    </div>
                  </div>
                  <a
                    href={`tel:${assignedTech.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 bg-white border border-slate-200 hover:border-primary text-primary text-xs font-bold px-4 py-2.5 rounded-xl transition"
                  >
                    <Phone className="w-4 h-4" />
                    <span>اتصال</span>
                  </a>
                </div>
              ) : (
                <div className="bg-primary-subtle/60 border border-primary/15 rounded-2xl p-5 space-y-2">
                  <p className="text-sm font-bold text-slate-900">
                    جاري ترشيح وتعيين أقرب فني معتمد لموقعك...
                  </p>
                  <p className="text-xs text-slate-600">
                    سيقوم فريق العمليات بتعيين الفني المناسب وإشعارك فور تأكيد التعيين.
                  </p>
                </div>
              )}
            </div>

            {isCompleted && user?.role === 'customer' && (
              <RatingForm
                existingRating={order.review}
                onSubmit={handleReviewSubmit}
              />
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <span>تفاصيل الفاتورة</span>
                </h2>
                <span className="text-xs font-bold text-slate-400 tabular-nums" dir="ltr">
                  #{order.orderNumber}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                {(order.services || []).map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3">
                    <span className="text-slate-700">
                      {item.name} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                    </span>
                    <span className="font-bold text-slate-900 tabular-nums">
                      {item.price * item.quantity} ج.م
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between text-slate-600">
                  <span>رسوم الانتقال والفحص</span>
                  <span className="font-bold text-primary">مجاناً</span>
                </div>
              </div>

              <div className="bg-surface-muted rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    {isCompleted ? 'الإجمالي النهائي المدفوع' : 'الإجمالي المستحق'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {order.paymentMethod === 'card' ? 'بطاقة إلكترونية / ميزة' : 'نقداً بعد إتمام الخدمة'}
                  </p>
                </div>
                <span className="text-2xl font-black text-primary tabular-nums">{order.total} ج.م</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
