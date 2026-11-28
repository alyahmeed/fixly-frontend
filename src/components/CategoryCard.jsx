import { Link } from 'react-router-dom';
import { ArrowLeft, Refrigerator, Snowflake, Wrench, Zap } from 'lucide-react';

const ICON_MAP = {
  Snowflake,
  Wrench,
  Zap,
  Refrigerator,
};

const BADGE_STYLES = {
  accent: 'bg-accent-soft text-accent-hover',
  primary: 'bg-primary-subtle text-primary',
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.icon] || Wrench;
  const badgeStyle = BADGE_STYLES[category.badgeTone] || BADGE_STYLES.primary;

  return (
    <Link
      to={`/services/${category.slug}`}
      className="group bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-primary-subtle text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
            <Icon className="w-6 h-6" />
          </div>
          {category.badge && (
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${badgeStyle}`}>
              {category.badge}
            </span>
          )}
        </div>

        <h3 className="text-lg font-extrabold text-slate-900 mb-2 group-hover:text-primary transition-colors">
          {category.name}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed mb-6">
          {category.description}
        </p>
      </div>

      <div className="flex items-center justify-between text-sm font-bold text-slate-700 group-hover:text-primary pt-3 border-t border-slate-100">
        <span className="tabular-nums">استكشف الخدمات ({category.serviceCount})</span>
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      </div>
    </Link>
  );
}
