import { Star, ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { genesisData } from '../../data/genesis';

export function Hero() {
  return (
    <section 
      className="relative w-full min-h-[480px] md:min-h-[650px] lg:min-h-[700px] flex items-center overflow-hidden pt-10 pb-12 sm:pt-16 sm:pb-16 md:py-24 lg:py-32"
    >
      {/* Background image scales independently of text */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-[position:82%_center] md:bg-center hero-bg-zoom pointer-events-none"
        style={{ backgroundImage: "url('/assets/genesis-hero-new.webp')" }}
        aria-hidden="true"
      />
      {/* Deep navy gradient overlay for mobile readability, side gradient for desktop */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B2239]/70 via-[#0B2239]/80 to-[#0B2239]/95 pointer-events-none md:hidden"></div>
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0B2239]/90 via-[#0B2239]/50 to-transparent pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-xl">
          
          <div className="hero-headline-enter">
            <div className="eyebrow-dark mb-4 md:mb-6">
              GENESIS DIAGNOSTICS & IMAGING CENTRE
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight mb-4 md:mb-6">
              Comprehensive Diagnostic & Genetic Services Under One Roof
            </h1>
          </div>
          
          <div className="hero-fade-up hero-delay-1 text-base sm:text-lg text-slate-100 mb-6 md:mb-8 leading-relaxed max-w-lg space-y-4">
            <p>
              Get access to reliable diagnostic testing, advanced genetic testing, and comprehensive health check-ups all in one place.
            </p>
            <p className="hidden sm:block">
              From routine health assessments to advanced genomic and molecular testing, we provide convenient, technology-driven solutions to help you understand your health better and make informed decisions.
            </p>
          </div>
          
          <div className="hero-fade-up hero-delay-2 flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 md:mb-10">
            <a href="tel:+919701552056" className="btn bg-medical hover:bg-medical/90 text-white border-0 flex items-center justify-center w-full sm:w-auto glow-red-hover transition-all">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
            <Link 
              to="/tests"
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm group flex items-center justify-center transition-all w-full sm:w-auto"
            >
              Explore Tests & Prices
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="hero-fade-up hero-delay-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
              ))}
            </div>
            <div className="text-sm flex items-center text-slate-200">
              <span className="font-bold text-white text-base mr-2">{genesisData.reviews.rating}</span>
              <span>{genesisData.reviews.count} Google Reviews</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
