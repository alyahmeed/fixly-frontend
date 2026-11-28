import { useState } from 'react';
import { CheckCircle2, Send, Star } from 'lucide-react';

export default function RatingForm({ existingRating, onSubmit }) {
  const [stars, setStars] = useState(existingRating?.stars || 0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState(existingRating?.comment || '');
  const [submitted, setSubmitted] = useState(Boolean(existingRating));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (stars === 0) return;
    onSubmit(stars, comment);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 text-center space-y-2">
        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
        <h4 className="text-base font-extrabold text-slate-900">شكراً لتقييمك!</h4>
        <div className="flex items-center justify-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <Star
              key={n}
              className={`w-5 h-5 ${
                n <= stars ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
              }`}
            />
          ))}
        </div>
        {comment && <p className="text-xs text-slate-600 pt-1">"{comment}"</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h4 className="text-base font-extrabold text-slate-900">تقييم الخدمة</h4>
          <p className="text-xs text-slate-400">رأيك يساعدنا على تحسين جودة خدماتنا</p>
        </div>

        <div className="flex items-center gap-1" dir="ltr">
          {[1, 2, 3, 4, 5].map((n) => {
            const active = n <= (hovered || stars);
            return (
              <button
                key={n}
                type="button"
                onMouseEnter={() => setHovered(n)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => setStars(n)}
                className="p-0.5 transition-transform hover:scale-110"
                aria-label={`تقييم ${n} نجوم`}
              >
                <Star
                  className={`w-6 h-6 ${
                    active ? 'fill-amber-400 text-amber-400' : 'text-amber-400/40'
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
        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
      />

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={stars === 0}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-bold px-5 py-2.5 rounded-xl transition"
        >
          <Send className="w-4 h-4" />
          <span>إرسال التقييم</span>
        </button>
      </div>
    </form>
  );
}
