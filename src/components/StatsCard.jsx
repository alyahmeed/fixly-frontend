export default function StatsCard({ title, value, subtitle, icon: Icon, tone = 'primary' }) {
  const toneClasses = {
    primary: 'bg-primary-subtle text-primary',
    accent: 'bg-accent-soft text-accent',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex items-center justify-between gap-4">
      <div>
        <p className="text-xs font-semibold text-slate-500 mb-1">{title}</p>
        <p className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {Icon && (
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
            toneClasses[tone] || toneClasses.primary
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
}
