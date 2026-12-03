import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';

export function MobileCallButton() {
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 md:hidden transition-opacity duration-300 ${
        isFooterVisible ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
    >
      <span
        className="call-pulse absolute inset-0 rounded-full bg-medical pointer-events-none"
        aria-hidden="true"
      />
      <a
        href="tel:+919701552056"
        aria-label="Call Genesis Diagnostic"
        tabIndex={isFooterVisible ? -1 : 0}
        className="relative w-[52px] h-[52px] rounded-full bg-medical hover:bg-medical-dark text-white shadow-lg flex items-center justify-center transition-transform duration-200 active:scale-[0.98]"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}
