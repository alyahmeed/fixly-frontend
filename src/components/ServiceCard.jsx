import { useState } from 'react';
import { Clock, Star, Plus, Minus, Wrench } from 'lucide-react';
import { useFixly } from '../context/FixlyContext';

export default function ServiceCard({ service, onBookClick }) {
  const { cart, addToCart, updateCartQty } = useFixly();
  const [imgError, setImgError] = useState(false);

  const cartItem = cart.find((item) => item.serviceId === service.id);
  const qty = cartItem?.quantity || 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-slate-300 hover:shadow-md transition-all duration-200">
      <div>
        {/* Thumbnail */}
        <div className="relative h-44 bg-slate-100 overflow-hidden">
          {!imgError ? (
            <img
              src={service.image}
              alt={service.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-subtle to-blue-100 flex items-center justify-center text-primary">
              <Wrench className="w-10 h-10 opacity-70" />
            </div>
          )}

          {/* Top Badge */}
          {service.badge && (
            <span
              className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${
                service.badgeTone === 'accent'
                  ? 'bg-accent text-white'
                  : 'bg-primary text-white'
              }`}
            >
              {service.badge}
            </span>
          )}

          {/* Duration Pill */}
          <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur text-white text-[11px] font-semibold flex items-center gap-1 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{service.duration}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-primary bg-primary-subtle px-2 py-0.5 rounded-md">
              {service.tag}
            </span>
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-slate-900 font-bold">{service.rating}</span>
              <span className="text-slate-400">({service.reviewsCount} تقييم)</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-slate-900 mb-1.5 leading-snug">
            {service.title}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
            {service.description}
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] text-slate-400">{service.priceLabel}</p>
          <p className="text-lg font-extrabold text-slate-900 tabular-nums">
            {service.price}{' '}
            <span className="text-xs font-bold text-accent">ج.م</span>
          </p>
        </div>

        {qty > 0 ? (
          <div className="flex items-center gap-2 bg-primary-subtle border border-primary/20 rounded-lg px-2 py-1.5">
            <button
              type="button"
              onClick={() => updateCartQty(service.id, 1)}
              className="w-7 h-7 rounded-md bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
              aria-label="زيادة الكمية"
            >
              <Plus className="w-4 h-4" />
            </button>
            <span className="w-6 text-center text-sm font-bold text-slate-900 tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => updateCartQty(service.id, -1)}
              className="w-7 h-7 rounded-md bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-50 transition"
              aria-label="تقليل الكمية"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              addToCart(service);
              if (onBookClick) onBookClick(service);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm transition"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة للطلب</span>
          </button>
        )}
      </div>
    </div>
  );
}
