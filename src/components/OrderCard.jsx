import {
  Calendar,
  Phone,
  Headphones,
  Receipt,
  ChevronDown,
  ChevronUp,
  BadgeCheck,
  Star,
  ArrowLeft,
  Banknote,
  CreditCard,
} from 'lucide-react';
import StatusStepper from './StatusStepper';
import RatingForm from './RatingForm';
import { ORDER_STATUS_STEPS } from '../data/bookings';

const STATUS_BADGE = {
  received: { label: 'تم الاستلام', cls: 'bg-slate-100 text-slate-700' },
  confirmed: { label: 'تم التأكيد', cls: 'bg-primary-subtle text-primary' },
  on_the_way: { label: 'في الطريق', cls: 'bg-amber-50 text-amber-700' },
  in_progress: { label: 'جاري التنفيذ', cls: 'bg-indigo-50 text-indigo-700' },
  completed: { label: 'مكتمل', cls: 'bg-emerald-50 text-emerald-700' },
};

export default function OrderCard({
  booking,
  technician,
  expanded,
  onToggleExpand,
  onAdvanceStatus,
  onSelectStatus,
  onSubmitRating,
}) {
  const badge = STATUS_BADGE[booking.status] || STATUS_BADGE.received;
  const isCompleted = booking.status === 'completed';
  const currentStepIdx = ORDER_STATUS_STEPS.findIndex(
    (s) => s.key === booking.status
  );
  const nextStep =
    currentStepIdx >= 0 && currentStepIdx < ORDER_STATUS_STEPS.length - 1
      ? ORDER_STATUS_STEPS[currentStepIdx + 1]
      : null;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums">
            #{booking.id}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{booking.createdAt}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold">
            {booking.categoryName}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${badge.cls}`}>
            {badge.label}
          </span>
          {onToggleExpand && (
            <button
              type="button"
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              <span>{expanded ? 'إخفاء' : 'عرض التفاصيل'}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Collapsed Summary */}
      {!expanded && (
        <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-slate-900">{booking.title}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              الموعد: {booking.scheduledDayLabel} • {booking.scheduledSlot}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-left">
              <p className="text-[11px] text-slate-400">الإجمالي</p>
              <p className="text-base font-extrabold text-slate-900 tabular-nums">
                {booking.total} ج.م
              </p>
            </div>
            {onToggleExpand && (
              <button
                type="button"
                onClick={onToggleExpand}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition"
              >
                <span>تتبع الطلب</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Expanded Body */}
      {expanded && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* Stepper + Quick Demo Advance */}
          <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4 space-y-4">
            <StatusStepper
              currentStatus={booking.status}
              timestamps={booking.statusTimestamps}
              interactive={Boolean(onSelectStatus)}
              onStepSelect={onSelectStatus}
            />

            {nextStep && onAdvanceStatus && (
              <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  يمكنك محاكاة تقدم الطلب مباشرة أو الضغط على أي مرحلة أعلاه:
                </p>
                <button
                  type="button"
                  onClick={() => onAdvanceStatus(booking.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-bold shadow-sm transition"
                >
                  <span>تحديث الحالة إلى: {nextStep.label}</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Two-Column Grid: Technician + Rating (Right) & Invoice (Left) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Invoice */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold text-slate-900">
                    تفاصيل الفاتورة النهائية
                  </h4>
                  <Receipt className="w-4 h-4 text-primary" />
                </div>

                <div className="space-y-2.5 text-xs">
                  {booking.items.map((item, idx) => (
                    <div
                      key={`${item.serviceId}-${idx}`}
                      className="flex items-center justify-between gap-2 text-slate-700"
                    >
                      <span>
                        {item.title}{' '}
                        {item.quantity > 1 ? `× ${item.quantity}` : ''}
                      </span>
                      <span className="font-bold tabular-nums shrink-0">
                        {item.price * item.quantity} ج.م
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between text-slate-600">
                    <span>رسوم الانتقال والفحص</span>
                    <span className="font-bold text-primary">مجاناً</span>
                  </div>

                  {booking.discount > 0 && (
                    <div className="flex items-center justify-between bg-accent-soft/70 text-orange-800 px-2.5 py-1.5 rounded-lg font-bold">
                      <span>خصم كوبون {booking.couponCode}</span>
                      <span className="tabular-nums">-{booking.discount} ج.م</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-700">
                    الإجمالي النهائي {isCompleted ? 'المدفوع' : 'المستحق'}
                  </p>
                  <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                    {booking.paymentMethod === 'card' ? (
                      <CreditCard className="w-3.5 h-3.5 text-primary" />
                    ) : (
                      <Banknote className="w-3.5 h-3.5 text-accent" />
                    )}
                    <span>{booking.paymentLabel}</span>
                  </p>
                </div>
                <p className="text-xl font-extrabold text-primary tabular-nums">
                  {booking.total} <span className="text-xs font-bold">ج.م</span>
                </p>
              </div>
            </div>

            {/* Technician & Rating */}
            <div className="lg:col-span-7 space-y-4">
              {/* Technician Info */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
                {technician ? (
                  <>
                    <div className="flex items-center gap-3">
                      <img
                        src={technician.avatar}
                        alt={technician.name}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                      />
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-sm font-bold text-slate-900">
                            {technician.name}
                          </span>
                          <BadgeCheck className="w-4 h-4 text-primary" />
                        </div>
                        <p className="text-xs text-slate-500">{technician.specialty}</p>
                        <div className="flex items-center gap-1 text-xs text-slate-600 mt-0.5 tabular-nums">
                          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                          <span className="font-bold text-slate-900">
                            {technician.rating}
                          </span>
                          <span className="text-slate-400">
                            (+{technician.reviewsCount} تقييم)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${technician.phone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
                      >
                        <Phone className="w-3.5 h-3.5 text-primary" />
                        <span>اتصال</span>
                      </a>
                      <a
                        href="tel:FIXLY-800-123"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
                      >
                        <Headphones className="w-3.5 h-3.5 text-slate-600" />
                        <span>الدعم</span>
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="w-full flex items-center justify-between text-xs text-slate-500">
                    <span>جاري ترشيح وتعيين أقرب فني معتمد لطلبك...</span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 font-bold">
                      قيد التعيين
                    </span>
                  </div>
                )}
              </div>

              {/* Rating Form */}
              <RatingForm
                existingRating={booking.rating}
                onSubmit={(stars, comment) =>
                  onSubmitRating && onSubmitRating(booking.id, stars, comment)
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
