import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ChevronDown, Clock, Snowflake, Wrench, Zap } from 'lucide-react';

const CATEGORY_ICON = {
  ac: Snowflake,
  plumbing: Wrench,
  electricity: Zap,
};

const STATUS_BADGE = {
  received: { label: 'تم الاستلام', cls: 'bg-slate-100 text-slate-700' },
  confirmed: { label: 'تم التأكيد', cls: 'bg-primary-subtle text-primary' },
  on_the_way: { label: 'في الطريق', cls: 'bg-amber-50 text-amber-700' },
  in_progress: { label: 'جاري التنفيذ', cls: 'bg-accent-soft text-accent-hover' },
  completed: { label: 'مكتمل', cls: 'bg-emerald-50 text-emerald-700' },
};

export default function OrderCard({ order, isSelected, onSelect }) {
  const Icon = CATEGORY_ICON[order.category] || Wrench;
  const badge = STATUS_BADGE[order.status] || STATUS_BADGE.received;

  return (
    <div
      className={`bg-white rounded-2xl border p-4 sm:p-5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isSelected ? 'border-primary ring-2 ring-primary/10' : 'border-slate-100 hover:border-slate-200'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-sm font-black text-slate-900 tabular-nums" dir="ltr">
              #{order.id}
            </span>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${badge.cls}`}>
              {order.status === 'completed' ? (
                <CheckCircle2 className="w-3 h-3" />
              ) : (
                <Clock className="w-3 h-3" />
              )}
              {badge.label}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{order.title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{order.dateLabel}</p>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <div className="text-right sm:text-left">
          <span className="block text-[11px] text-slate-400">الإجمالي</span>
          <span className="text-base font-black text-slate-900 tabular-nums">{order.total} ج.م</span>
        </div>

        {onSelect ? (
          <button
            type="button"
            onClick={() => onSelect(order.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition ${
              order.status === 'completed'
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                : 'bg-primary hover:bg-primary-hover text-white'
            }`}
          >
            <span>{order.status === 'completed' ? 'عرض التفاصيل' : 'تتبع الطلب'}</span>
            {order.status === 'completed' ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ArrowLeft className="w-4 h-4" />
            )}
          </button>
        ) : (
          <Link
            to={`/confirmation/${order.id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-primary hover:bg-primary-hover text-white transition"
          >
            <span>تتبع الطلب</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
