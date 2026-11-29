import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Calendar,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  Receipt,
  Wrench,
} from 'lucide-react';
import Layout from '../components/Layout';
import StatusStepper from '../components/StatusStepper';
import { fixlyApi } from '../services/api';

export default function ConfirmationPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fixlyApi.getBookingById(id).then((data) => {
      if (active) {
        setBooking(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
            جاري تحميل تفاصيل التأكيد...
          </div>
        ) : !booking ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
            <h1 className="text-xl font-extrabold text-slate-900">
              لم يتم العثور على الطلب
            </h1>
            <Link
              to="/my-orders"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-bold"
            >
              <span>الانتقال إلى طلباتي</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            {/* Success Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 text-center space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1.5">
                <span className="inline-block px-3 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold">
                  تم الاستلام بنجاح
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  تم تأكيد استلام طلبك{' '}
                  <span className="text-primary tabular-nums">#{booking.id}</span>
                </h1>
                <p className="text-sm text-slate-500 max-w-lg mx-auto">
                  سيتم تعيين أقرب فني معتمد لطلبك وإرسال بياناته وتنبيهات الوصول فوراً.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 text-right">
                <StatusStepper
                  currentStatus={booking.status}
                  timestamps={booking.statusTimestamps}
                />
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span>تفاصيل الموعد والعنوان</span>
                </h2>
                <div className="space-y-2 text-xs text-slate-600">
                  <p>
                    <strong className="text-slate-900">تاريخ الزيارة:</strong>{' '}
                    {booking.scheduledDate} ({booking.scheduledDayLabel})
                  </p>
                  <p>
                    <strong className="text-slate-900">الفترة الزمنية:</strong>{' '}
                    {booking.scheduledSlot}
                  </p>
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      {booking.customer?.city}، {booking.customer?.district} —{' '}
                      {booking.customer?.street} ({booking.customer?.building})
                    </span>
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-primary" />
                  <span>ملخص الخدمات والفاتورة</span>
                </h2>
                <div className="space-y-2 text-xs">
                  {booking.items.map((item, i) => (
                    <div
                      key={`${item.serviceId}-${i}`}
                      className="flex items-center justify-between text-slate-700"
                    >
                      <span>
                        {item.title} {item.quantity > 1 ? `× ${item.quantity}` : ''}
                      </span>
                      <span className="font-bold tabular-nums">
                        {item.price * item.quantity} ج.م
                      </span>
                    </div>
                  ))}
                  {booking.discount > 0 && (
                    <div className="flex items-center justify-between text-accent font-bold">
                      <span>خصم كوبون {booking.couponCode}</span>
                      <span className="tabular-nums">-{booking.discount} ج.م</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-sm font-extrabold text-slate-900">
                    <span>الإجمالي المستحق ({booking.paymentLabel})</span>
                    <span className="text-primary tabular-nums">{booking.total} ج.م</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Actions */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600 font-semibold">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <span>يمكنك متابعة حالة الطلب خطوة بخطوة أو تجربة تعيين الفني من لوحة الإدارة.</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/admin/orders"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
                >
                  <Wrench className="w-4 h-4 text-primary" />
                  <span>لوحة الإدارة (تعيين فني)</span>
                </Link>
                <Link
                  to="/my-orders"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-extrabold shadow-sm transition"
                >
                  <span>تتبع الطلب الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
