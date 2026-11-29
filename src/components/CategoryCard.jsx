import { Link } from 'react-router-dom';
import { Snowflake, Wrench, Zap, Cpu, Sparkles, ArrowLeft } from 'lucide-react';

const ICON_MAP = {
  Snowflake,
  Wrench,
  Zap,
  Cpu,
  Sparkles,
};

export default function CategoryCard({ category }) {
  const Icon = ICON_MAP[category.icon] || Wrench;
  const isAccent = category.badgeTone === 'accent';

  return (
    <Link
      to={`/services/${category.slug}`}
      className="group bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between hover:border-primary/50 hover:shadow-md transition-all duration-200"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="w-11 h-11 rounded-xl bg-primary-subtle text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
            <Icon className="w-5 h-5" />
          </div>
          {category.badge && (
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                isAccent
                  ? 'bg-accent-soft text-orange-700'
                  : 'bg-primary-subtle text-primary'
              }`}
            >
              {category.badge}
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-primary transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
          {category.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary">
        <span>استكشف الخدمات ({category.serviceCount})</span>
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
