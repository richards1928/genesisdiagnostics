import { Phone } from 'lucide-react';

export function MobileCallButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 md:hidden">
      <span
        className="call-pulse absolute inset-0 rounded-full bg-medical pointer-events-none"
        aria-hidden="true"
      />
      <a
        href="tel:+919701552056"
        aria-label="Call Genesis Diagnostic"
        className="relative w-14 h-14 rounded-full bg-medical hover:bg-medical-dark text-white shadow-lg flex items-center justify-center transition-transform duration-200 active:scale-[0.98]"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
}
