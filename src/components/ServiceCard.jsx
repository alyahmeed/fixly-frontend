import { Check, Clock, Minus, Plus, PlusCircle, ShieldCheck, Star } from 'lucide-react';
import { useFixly } from '../context/FixlyContext';

const BADGE_STYLES = {
  accent: 'bg-accent text-white',
  primary: 'bg-primary text-white',
  emerald: 'bg-emerald-600 text-white',
  amber: 'bg-amber-500 text-white',
};

export default function ServiceCard({
  service,
  actionLabel = 'إضافة للطلب',
  onQuickBook,
  variant = 'default',
}) {
  const { cart, addToCart, updateCartQuantity } = useFixly();

  const cartItem = cart.find((item) => item.service.id === service.id);
  const badgeStyle = BADGE_STYLES[service.badgeTone] || 'bg-primary text-white';

  const handlePrimaryClick = () => {
    if (onQuickBook) {
      onQuickBook(service);
    } else {
      addToCart(service);
    }
  };

  if (variant === 'large') {
    return (
      <div
        className={`bg-white rounded-3xl border overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row ${
          cartItem ? 'border-primary/40 ring-2 ring-primary/10' : 'border-slate-100'
        }`}
      >
        {/* Large Image */}
        <div className="relative md:w-72 lg:w-80 aspect-[16/10] md:aspect-auto bg-slate-100 shrink-0 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {service.badge && (
            <span
              className={`absolute top-4 right-4 px-3.5 py-1.5 rounded-full text-xs font-extrabold shadow-md ${badgeStyle}`}
            >
              {service.badge}
            </span>
          )}
          <div className="absolute bottom-3 left-3 bg-slate-900/85 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 tabular-nums">
            <Clock className="w-4 h-4 text-slate-300" />
            <span>{service.duration}</span>
          </div>
        </div>

        {/* Spacious Content */}
        <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-primary-subtle text-primary text-xs font-extrabold">
                  {service.subLabel}
                </span>
                {cartItem && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                    <Check className="w-3.5 h-3.5" />
                    مضافة للطلب
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1 text-xs sm:text-sm font-bold text-slate-700 tabular-nums">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{service.rating}</span>
                <span className="text-slate-400 font-normal">({service.reviewsCount} تقييم)</span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
              {service.title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>

            <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>ضمان 30 يوماً • فحص ومعاينة مشمولة</span>
            </div>
          </div>

          {/* Clear Price & Big Action */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="block text-xs text-slate-400 font-semibold">
                {service.priceLabel}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl sm:text-3xl font-black text-primary tabular-nums">
                  {service.price}
                </span>
                <span className="text-sm font-extrabold text-accent">ج.م</span>
              </div>
            </div>

            {!onQuickBook && cartItem ? (
              <div className="flex items-center gap-3 bg-primary-subtle/70 border border-primary/20 rounded-2xl p-1.5">
                <button
                  type="button"
                  onClick={() => updateCartQuantity(service.id, 1)}
                  className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
                  aria-label="زيادة الكمية"
                >
                  <Plus className="w-5 h-5" />
                </button>
                <span className="w-8 text-center text-base font-black text-slate-900 tabular-nums">
                  {cartItem.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateCartQuantity(service.id, -1)}
                  className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 transition"
                  aria-label="إنقاص الكمية"
                >
                  <Minus className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handlePrimaryClick}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm sm:text-base font-extrabold px-6 py-3.5 rounded-2xl transition shadow-md shadow-primary/20"
              >
                {!onQuickBook && <PlusCircle className="w-5 h-5" />}
                <span>{actionLabel}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col">
      {/* Image */}
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {service.badge && (
          <span
            className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${badgeStyle}`}
          >
            {service.badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur text-white text-xs font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1.5 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-slate-300" />
          <span>{service.duration}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-primary">{service.subLabel}</span>
            <div className="flex items-center gap-1 text-xs font-bold text-slate-700 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{service.rating}</span>
              <span className="text-slate-400 font-normal">({service.reviewsCount} تقييم)</span>
            </div>
          </div>

          <h3 className="text-base font-extrabold text-slate-900 mb-1.5 leading-snug">
            {service.title}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
            {service.description}
          </p>
        </div>

        {/* Price & Action */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] text-slate-400">{service.priceLabel}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-slate-900 tabular-nums">
                {service.price}
              </span>
              <span className="text-xs font-bold text-accent">ج.م</span>
            </div>
          </div>

          {!onQuickBook && cartItem ? (
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl p-1">
              <button
                type="button"
                onClick={() => updateCartQuantity(service.id, 1)}
                className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
                aria-label="زيادة الكمية"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="w-6 text-center text-sm font-extrabold text-slate-900 tabular-nums">
                {cartItem.quantity}
              </span>
              <button
                type="button"
                onClick={() => updateCartQuantity(service.id, -1)}
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100 transition"
                aria-label="إنقاص الكمية"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handlePrimaryClick}
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition shadow-sm shadow-primary/20"
            >
              {!onQuickBook && <PlusCircle className="w-4 h-4" />}
              <span>{actionLabel}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
