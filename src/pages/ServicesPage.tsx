import { useEffect } from 'react';
import { Microscope, Activity, Droplets, ArrowRight, Dna, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HomeCollectionBanner } from '../components/sections/HomeCollectionBanner';

function ServicesHero() {
  return (
    <section 
      className="relative w-full min-h-[460px] md:min-h-0 md:h-[550px] lg:h-[600px] flex items-center overflow-hidden pt-24 pb-16 md:py-0 -mt-[1px]"
    >
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-[position:75%_center] md:bg-center hero-bg-zoom pointer-events-none"
        style={{ backgroundImage: "url('/assets/genesis-services-hero.webp')" }}
        aria-hidden="true"
      />
      {/* Deep navy gradient overlay on mobile, subtle left side gradient on desktop */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B2239]/70 via-[#0B2239]/80 to-[#0B2239]/95 pointer-events-none md:hidden"></div>
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0B2239]/95 via-[#0B2239]/70 to-transparent pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-xl">
          <div className="hero-headline-enter">
            <div className="eyebrow-dark mb-4">
              Our Services
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-tight mb-6">
              Diagnostic Testing & <br />
              Health Check-up Services
            </h1>
          </div>
          
          <p className="hero-fade-up hero-delay-1 text-base md:text-lg text-slate-100 leading-relaxed max-w-sm md:max-w-lg mb-8">
            Complete diagnostic and health check-up services for your wellbeing.
          </p>

          <div className="hero-fade-up hero-delay-2 flex flex-col sm:flex-row gap-3">
            <Link 
              to="/tests"
              className="btn bg-medical hover:bg-medical/90 text-white border-0 flex items-center justify-center group w-full sm:w-auto glow-red-hover transition-all py-3.5"
            >
              Explore Tests & Prices
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a 
              href="tel:+919701552056" 
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm flex items-center justify-center transition-all w-full sm:w-auto py-3.5"
            >
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCatalogue() {
  const sections = [
    {
      title: "Diagnostic Tests",
      desc: "Routine and specialized diagnostic testing, including comprehensive blood and urine tests.",
      icon: Droplets,
      link: "/tests",
      cta: "Explore Diagnostic Tests"
    },
    {
      title: "Radiology Services",
      desc: "Professional X-Ray imaging services including single view, two views, and specialized scans.",
      icon: Activity,
      link: "/tests",
      cta: "View Radiology Pricing"
    },
    {
      title: "Genetic Tests",
      desc: "Advanced genetic and molecular testing services.",
      icon: Dna,
      link: "/advanced-genetic-tests",
      cta: "Explore Genetic Tests"
    },
    {
      title: "Home Sample Collection",
      desc: "Convenient home sample collection services for routine testing.",
      icon: Microscope,
      link: "/contact",
      cta: "Schedule Collection"
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {sections.map((service, idx) => (
            <Link
              key={idx}
              to={service.link}
              style={{ transitionDelay: `${(idx % 4) * 90}ms` }}
              className="reveal card-hover group flex flex-col h-full bg-white rounded-2xl p-8 border border-border/60 shadow-sm hover:border-medical/30"
            >
              <div className="w-14 h-14 bg-background-soft rounded-xl flex items-center justify-center mb-6 border border-border/50 group-hover:bg-medical/10 group-hover:border-medical/20 transition-colors">
                <service.icon className="h-6 w-6 text-medical" />
              </div>
              <h2 className="text-xl font-heading font-bold text-primary mb-3">{service.title}</h2>
              <p className="text-text-secondary text-sm leading-relaxed mb-8 flex-grow">{service.desc}</p>
              <div className="flex items-center text-medical font-medium text-sm mt-auto">
                {service.cta}
                <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpecialServices() {
  return (
    <section className="py-16 bg-background-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal card-hover bg-white rounded-3xl p-8 md:p-12 border border-border/60 shadow-sm relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider text-medical-dark bg-medical/10 border border-medical/20 mb-4">
              Genetic & Molecular Tests
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-3">Genetic Tests</h2>
            <p className="text-text-secondary leading-relaxed text-base md:text-lg">
              Advanced genetic and molecular testing services provided in collaboration with Progenics Laboratories Pvt.Ltd.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link to="/advanced-genetic-tests" className="btn bg-primary hover:bg-primary/90 text-white border-0 transition-all inline-flex items-center justify-center w-full sm:w-auto whitespace-nowrap">
              Explore Genetic Tests
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesPage() {
  useEffect(() => {
    document.title = "Diagnostic Services | Genesis Diagnostic";
  }, []);

  return (
    <>
      <ServicesHero />
      <ServiceCatalogue />
      <SpecialServices />
      <HomeCollectionBanner sectionClassName="py-16 bg-white" />
    </>
  );
}
