export default function StatsCard({
  icon: Icon,
  label,
  value,
  subtitle,
  tone = 'primary',
}) {
  const toneClasses = {
    primary: 'bg-primary-subtle text-primary',
    accent: 'bg-accent-soft text-accent',
    emerald: 'bg-emerald-50 text-emerald-600',
    slate: 'bg-slate-100 text-slate-700',
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex items-start justify-between gap-3 shadow-sm">
      <div>
        <p className="text-xs font-semibold text-slate-500">{label}</p>
        <p className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
          {value}
        </p>
        {subtitle && (
          <p className="text-[11px] text-slate-400 mt-1">{subtitle}</p>
        )}
      </div>
      {Icon && (
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
            toneClasses[tone] || toneClasses.primary
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
