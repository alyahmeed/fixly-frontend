import { CheckCircle2, ClipboardCheck, ShieldCheck, Truck, Wrench, XCircle } from 'lucide-react';

export const STATUS_STEPS = [
  { key: 'pending', label: 'تم الاستلام' },
  { key: 'assigned', label: 'تم التعيين' },
  { key: 'on_the_way', label: 'في الطريق' },
  { key: 'in_progress', label: 'جاري التنفيذ' },
  { key: 'completed', label: 'مكتمل' },
];

const STEP_ICONS = {
  pending: ClipboardCheck,
  assigned: ShieldCheck,
  on_the_way: Truck,
  in_progress: Wrench,
  completed: CheckCircle2,
};

export default function StatusStepper({ currentStatus, stepTimestamps = {} }) {
  if (currentStatus === 'cancelled') {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex items-center gap-3 text-rose-700">
        <XCircle className="w-6 h-6 shrink-0" />
        <div>
          <p className="text-sm font-extrabold">تم إلغاء هذا الطلب</p>
          {stepTimestamps?.cancelled && (
            <p className="text-xs text-rose-600 tabular-nums mt-0.5">
              وقت الإلغاء: {stepTimestamps.cancelled}
            </p>
          )}
        </div>
      </div>
    );
  }

  const currentIndex = Math.max(
    0,
    STATUS_STEPS.findIndex((s) => s.key === currentStatus)
  );
  const progressPercent = Math.round(((currentIndex + 1) / STATUS_STEPS.length) * 100);

  return (
    <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="text-xs sm:text-sm font-bold text-slate-700">مراحل تنفيذ الطلب</span>
        <span className="text-xs font-bold text-primary tabular-nums">
          تم الإنجاز بنسبة {progressPercent}%
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative">
        {STATUS_STEPS.map((step, idx) => {
          const Icon = STEP_ICONS[step.key] || CheckCircle2;
          const isDone = idx < currentIndex;
          const isCurrent = idx === currentIndex;
          const isCompletedFinal = step.key === 'completed' && currentStatus === 'completed';
          const time = stepTimestamps?.[step.key];

          return (
            <div key={step.key} className="flex flex-col items-center text-center relative">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center mb-2 transition-all ${
                  isCompletedFinal
                    ? 'bg-accent text-white shadow-md shadow-accent/25'
                    : isDone || isCurrent
                    ? 'bg-primary text-white shadow-sm shadow-primary/20'
                    : 'bg-white border border-slate-200 text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <span
                className={`text-xs font-bold ${
                  isCompletedFinal
                    ? 'text-accent'
                    : isDone || isCurrent
                    ? 'text-slate-900'
                    : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
              <span className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
                {time || 'قيد الانتظار'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
