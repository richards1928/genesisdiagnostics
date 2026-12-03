import { useEffect, useRef, useState } from 'react';
import { Star, MessageSquareQuote, Home, Clock } from 'lucide-react';

export function StatsStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [rating, setRating] = useState(5.0);
  const [reviews, setReviews] = useState(24);
  const [distance, setDistance] = useState(3);
  const [closingHour, setClosingHour] = useState(9);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimated) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setHasAnimated(true);
      return;
    }

    let rafId = 0;

    const startCountUp = () => {
      const duration = 1200;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setRating(5.0 * eased);
        setReviews(Math.round(24 * eased));
        setDistance(Math.max(1, Math.round(3 * eased)));
        setClosingHour(Math.max(1, Math.round(9 * eased)));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setRating(5.0);
          setReviews(24);
          setDistance(3);
          setClosingHour(9);
        }
      };

      setRating(0);
      setReviews(0);
      setDistance(0);
      setClosingHour(0);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          startCountUp();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="bg-white border-b border-border/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-border/70">
          <div className="flex items-center gap-4 lg:pr-6">
            <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center flex-shrink-0">
              <Star className="w-5 h-5 text-amber-500 fill-amber-400" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-primary text-lg md:text-xl leading-tight tabular-nums">
                {rating.toFixed(1)}★
              </div>
              <div className="text-sm text-text-secondary">Google rating</div>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:px-6">
            <div className="w-11 h-11 rounded-xl bg-medical/10 border border-medical/15 flex items-center justify-center flex-shrink-0">
              <MessageSquareQuote className="w-5 h-5 text-medical" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-primary text-lg md:text-xl leading-tight tabular-nums">
                {reviews}+
              </div>
              <div className="text-sm text-text-secondary">reviews</div>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:px-6">
            <div className="w-11 h-11 rounded-xl bg-medical/10 border border-medical/15 flex items-center justify-center flex-shrink-0">
              <Home className="w-5 h-5 text-medical" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-primary text-base md:text-lg leading-tight tabular-nums">
                Free home collection
              </div>
              <div className="text-sm text-text-secondary tabular-nums">within {distance} km</div>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:pl-6">
            <div className="w-11 h-11 rounded-xl bg-medical/10 border border-medical/15 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-medical" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-primary text-base md:text-lg leading-tight tabular-nums">
                Open till {closingHour} PM
              </div>
              <div className="text-sm text-text-secondary">Gokul Plots, Hyderabad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
