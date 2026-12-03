import { Home, Phone } from 'lucide-react';
import { genesisData } from '../../data/genesis';

interface HomeCollectionBannerProps {
  embedded?: boolean;
  sectionClassName?: string;
}

export function HomeCollectionBanner({
  embedded = false,
  sectionClassName = 'py-16 bg-background-soft',
}: HomeCollectionBannerProps) {
  const phoneLink = `tel:${genesisData.phone.replace(/\s+/g, '')}`;

  const banner = (
    <div className="reveal bg-primary text-white rounded-3xl p-8 md:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
          <Home className="w-7 h-7 text-white" />
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-heading font-extrabold text-white mb-1.5">
            Free home sample collection within 3 km
          </h3>
          <p className="text-slate-300 text-base md:text-lg font-medium">
            ₹200 beyond 3 km
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center lg:items-end flex-shrink-0">
        <a
          href={phoneLink}
          className="btn bg-medical hover:bg-medical/90 text-white border-0 px-8 py-4 rounded-xl glow-red-hover inline-flex items-center justify-center transition-all text-base font-bold w-full sm:w-auto whitespace-nowrap"
        >
          <Phone className="mr-2 h-5 w-5 flex-shrink-0" />
          Book Home Collection
        </a>
      </div>
    </div>
  );

  if (embedded) {
    return banner;
  }

  return (
    <section className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {banner}
      </div>
    </section>
  );
}
