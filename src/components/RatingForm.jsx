import { useState } from 'react';
import { Star, Send, CheckCircle2 } from 'lucide-react';

export default function RatingForm({ existingRating, onSubmit }) {
  const [stars, setStars] = useState(existingRating?.stars || 0);
  const [hoverStars, setHoverStars] = useState(0);
  const [comment, setComment] = useState(existingRating?.comment || '');
  const [submitted, setSubmitted] = useState(Boolean(existingRating));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (stars === 0) return;
    onSubmit(stars, comment.trim());
    setSubmitted(true);
  };

  if (submitted && existingRating) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>شكراً لتقييمك الخدمة!</span>
          </div>
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`w-4 h-4 ${
                  n <= existingRating.stars
                    ? 'fill-accent text-accent'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
        {existingRating.comment && (
          <p className="text-xs text-slate-700 bg-white/80 rounded-lg p-2.5 border border-emerald-100">
            "{existingRating.comment}"
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-slate-900">تقييم الخدمة</h4>
          <p className="text-xs text-slate-500">رأيك يساعدنا على تحسين جودة خدماتنا</p>
        </div>

        <div className="flex items-center gap-1" dir="ltr">
          {[1, 2, 3, 4, 5].map((n) => {
            const active = n <= (hoverStars || stars);
            return (
              <button
                key={n}
                type="button"
                onMouseEnter={() => setHoverStars(n)}
                onMouseLeave={() => setHoverStars(0)}
                onClick={() => setStars(n)}
                className="p-0.5 transition-transform hover:scale-110"
                aria-label={`تقييم ${n} نجوم`}
              >
                <Star
                  className={`w-6 h-6 ${
                    active ? 'fill-accent text-accent' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      <textarea
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="شاركنا رأيك في جودة الخدمة والتزام الفني بالموعد..."
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
      />

      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] text-slate-400">
          {stars === 0 ? 'اختر عدد النجوم لإرسال التقييم' : `التقييم المختار: ${stars} من 5`}
        </span>
        <button
          type="submit"
          disabled={stars === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs font-bold transition"
        >
          <Send className="w-3.5 h-3.5" />
          <span>إرسال التقييم</span>
        </button>
      </div>
    </form>
  );
}
