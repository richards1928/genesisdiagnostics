import { useEffect, useRef, useState } from 'react';
import { Star, MessageSquareQuote, Home, Clock } from 'lucide-react';
import { genesisData } from '../../data/genesis';

const TARGET_RATING = Number(genesisData.reviews.rating);
const TARGET_REVIEWS = genesisData.reviews.count;

export function StatsStrip() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAnimatedRef = useRef<boolean>(false);
  const [rating, setRating] = useState(TARGET_RATING);
  const [reviews, setReviews] = useState(TARGET_REVIEWS);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      hasAnimatedRef.current = true;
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

        setRating(TARGET_RATING * eased);
        setReviews(Math.round(TARGET_REVIEWS * eased));

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setRating(TARGET_RATING);
          setReviews(TARGET_REVIEWS);
        }
      };

      setRating(0);
      setReviews(0);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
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
  }, []);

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
              <div className="font-heading font-extrabold text-primary text-base md:text-lg leading-tight">
                Free home collection
              </div>
              <div className="text-sm text-text-secondary">within 3 km</div>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:pl-6">
            <div className="w-11 h-11 rounded-xl bg-medical/10 border border-medical/15 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-medical" />
            </div>
            <div>
              <div className="font-heading font-extrabold text-primary text-base md:text-lg leading-tight">
                Open 7:30 AM – 9 PM
              </div>
              <div className="text-sm text-text-secondary">Gokul Plots, Hyderabad</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
