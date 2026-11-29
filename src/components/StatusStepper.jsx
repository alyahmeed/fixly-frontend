import {
  FileText,
  BadgeCheck,
  Truck,
  Wrench,
  CheckCircle2,
} from 'lucide-react';
import { ORDER_STATUS_STEPS } from '../data/bookings';

const STEP_ICONS = {
  received: FileText,
  confirmed: BadgeCheck,
  on_the_way: Truck,
  in_progress: Wrench,
  completed: CheckCircle2,
};

export default function StatusStepper({
  currentStatus,
  timestamps = {},
  onStepSelect,
  interactive = false,
}) {
  const currentIdx = Math.max(
    0,
    ORDER_STATUS_STEPS.findIndex((s) => s.key === currentStatus)
  );
  const progressPercent = Math.round(
    ((currentIdx + 1) / ORDER_STATUS_STEPS.length) * 100
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-slate-700">مراحل تنفيذ الطلب</span>
        <span className="text-primary tabular-nums">
          تم الإنجاز بنسبة {progressPercent}%
        </span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Steps */}
      <div className="grid grid-cols-5 gap-2 pt-1">
        {ORDER_STATUS_STEPS.map((step, idx) => {
          const Icon = STEP_ICONS[step.key] || FileText;
          const isCompleted = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          const isFinalCompleted =
            step.key === 'completed' && currentStatus === 'completed';

          const circleClass = isFinalCompleted
            ? 'bg-accent text-white ring-4 ring-orange-100'
            : isCurrent
            ? 'bg-primary text-white ring-4 ring-blue-100'
            : isCompleted
            ? 'bg-primary text-white'
            : 'bg-slate-100 text-slate-400';

          const textClass = isFinalCompleted
            ? 'text-accent font-bold'
            : isCurrent || isCompleted
            ? 'text-slate-900 font-bold'
            : 'text-slate-400 font-medium';

          const time = timestamps[step.key];

          return (
            <button
              key={step.key}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onStepSelect && onStepSelect(step.key)}
              className={`flex flex-col items-center text-center gap-1.5 ${
                interactive ? 'cursor-pointer hover:opacity-90' : 'cursor-default'
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${circleClass}`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className={`text-[11px] sm:text-xs leading-tight ${textClass}`}>
                {step.label}
              </span>
              <span className="text-[10px] text-slate-400 tabular-nums h-3.5">
                {time || (isCompleted || isCurrent ? step.timeDefault : '—')}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
