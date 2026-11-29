import { useEffect, useRef, useState } from 'react';

export default function TaglineReveal({ text }) {
  const words = text.split(' ');
  const containerRef = useRef(null);
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setActiveCount(words.length);
      return;
    }

    let rafId = null;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.3;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setActiveCount(Math.round(clamped * words.length));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        updateProgress();
        rafId = null;
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          updateProgress();
          window.addEventListener('scroll', onScroll, { passive: true });
        } else {
          window.removeEventListener('scroll', onScroll);
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [words.length]);

  return (
    <section className="py-16 sm:py-20 bg-surface border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={containerRef}>
        <p className="heading-3 sm:heading-2 text-slate-900 max-w-[680px] mx-auto leading-relaxed">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className={`inline-block ml-2 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx < activeCount ? 'opacity-100' : 'opacity-25'
              }`}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
