import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  FileText,
  MapPin,
  Phone,
  PlayCircle,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import StatusStepper from '../components/StatusStepper';
import RatingForm from '../components/RatingForm';
import { useFixly } from '../context/FixlyContext';

export default function ConfirmationPage() {
  const { id = 'FIX-1042' } = useParams();
  const { bookings, technicians, advanceOrderStatus, submitRating } = useFixly();

  const normalizedId = id.replace(/^#/, '').toUpperCase();
  const order = bookings.find((b) => b.id.toUpperCase() === normalizedId) || bookings[0];

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col bg-surface-muted">
        <Navbar />
        <main className="flex-1 max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-black text-slate-900">الطلب غير موجود</h1>
          <Link to="/my-orders" className="inline-block bg-primary text-white px-6 py-3 rounded-xl font-bold">
            العودة إلى طلباتي
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const assignedTech = technicians.find((t) => t.id === order.technicianId) || null;
  const isCompleted = order.status === 'completed';

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Confirmation Hero */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
                  تم استلام وتأكيد الحجز
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  طلب رقم <span className="text-primary tabular-nums" dir="ltr">#{order.id}</span>
                </h1>
                <p className="text-sm text-slate-500 mt-1">{order.title}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {!isCompleted && (
                <button
                  type="button"
                  onClick={() => advanceOrderStatus(order.id)}
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition shadow-sm"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>تقدم للخطوة التالية (معاينة)</span>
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
                <strong className="text-slate-900">الموعد:</strong> {order.visitDate} • {order.timeSlot}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-600">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span className="truncate">
                <strong className="text-slate-900">العنوان:</strong> {order.district}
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

        {/* Status Stepper */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
          <StatusStepper currentStatus={order.status} stepTimestamps={order.stepTimestamps} />
        </div>

        {/* Technician & Invoice Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Technician Card */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
              <h2 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-primary" />
                <span>بيانات الفني المختص</span>
              </h2>

              {assignedTech ? (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-muted rounded-2xl p-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={assignedTech.avatar}
                      alt={assignedTech.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                    />
                    <div>
                      <p className="text-base font-extrabold text-slate-900">{assignedTech.name}</p>
                      <p className="text-xs text-slate-500">{assignedTech.specialty}</p>
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 mt-1 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{assignedTech.rating}</span>
                        <span className="text-slate-400 font-normal">
                          ({assignedTech.reviewsCount} تقييم)
                        </span>
                      </div>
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
                <div className="bg-primary-subtle/60 border border-primary/15 rounded-2xl p-5 space-y-3">
                  <p className="text-sm font-bold text-slate-900">
                    جاري ترشيح وتعيين أقرب فني معتمد لموقعك...
                  </p>
                  <p className="text-xs text-slate-600">
                    يمكنك تعيين الفني فوراً من لوحة الإدارة لمحاكاة دورة الطلب الكاملة.
                  </p>
                  <Link
                    to="/admin/orders"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary hover:underline"
                  >
                    <span>الذهاب إلى لوحة الإدارة لتعيين فني</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {isCompleted && (
              <RatingForm
                existingRating={order.rating}
                onSubmit={(stars, comment) => submitRating(order.id, stars, comment)}
              />
            )}
          </div>

          {/* Invoice Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  <span>تفاصيل الفاتورة</span>
                </h2>
                <span className="text-xs font-bold text-slate-400 tabular-nums" dir="ltr">
                  #{order.id}
                </span>
              </div>

              <div className="space-y-3 text-sm">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3">
                    <span className="text-slate-700">
                      {item.title} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                    </span>
                    <span className="font-bold text-slate-900 tabular-nums">
                      {item.unitPrice * item.quantity} ج.م
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between text-slate-600">
                  <span>رسوم الانتقال والفحص</span>
                  <span className="font-bold text-primary">مجاناً</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex items-center justify-between bg-accent-soft/60 text-accent-hover px-3 py-2 rounded-xl font-bold text-xs">
                    <span>خصم كوبون {order.promoCode}</span>
                    <span className="tabular-nums">-{order.discount} ج.م</span>
                  </div>
                )}
              </div>

              <div className="bg-surface-muted rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">
                    {isCompleted ? 'الإجمالي النهائي المدفوع' : 'الإجمالي المستحق'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{order.paymentLabel}</p>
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
