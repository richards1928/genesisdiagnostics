import { ShieldCheck, HeartPulse, Stethoscope, Users, Star } from 'lucide-react';
import { genesisData } from '../../data/genesis';

const features = [
  {
    name: 'Affordable Services',
    description: 'Patients have highlighted the affordable nature of the services in their reviews.',
    icon: HeartPulse,
  },
  {
    name: 'Hygienic Sample Collection',
    description: 'Patients have specifically mentioned hygienic sample collection in their reviews.',
    icon: ShieldCheck,
  },
  {
    name: 'Experienced Technicians',
    description: 'Reviews mention experienced technicians and helpful service.',
    icon: Stethoscope,
  },
  {
    name: 'Patient-Friendly Staff',
    description: 'Multiple reviews describe the staff as polite, cooperative and helpful.',
    icon: Users,
  },
];

export function WhyGenesis() {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(genesisData.address)}`;

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Google Rating Box */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary mb-5 tracking-tight">
              Why Patients Choose Genesis
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Patient experiences highlight the people-focused service behind Genesis Diagnostic.
            </p>
          </div>

          {/* Google Rating Box */}
          <div className="bg-slate-50 border border-border/60 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 shadow-sm shrink-0">
            <div>
              <div className="flex items-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <div className="text-sm flex items-center">
                <span className="font-bold text-primary text-base mr-2">{genesisData.reviews.rating}</span>
                <span className="text-text-secondary">{genesisData.reviews.count} Google reviews</span>
              </div>
            </div>

            <div className="hidden sm:block w-px h-12 bg-border/60 mx-2"></div>

            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline text-sm py-2 px-4 shadow-sm whitespace-nowrap"
            >
              View on Google
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <div 
              key={feature.name} 
              style={{ transitionDelay: `${(idx % 4) * 90}ms` }}
              className="reveal card-hover group h-full flex flex-col bg-white rounded-2xl p-8 border border-border/60 shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:border-border"
            >
              <div className="w-14 h-14 bg-background-soft rounded-xl flex items-center justify-center mb-8 border border-border/50 group-hover:bg-medical/5 group-hover:border-medical/20 group-hover:glow-red transition-all">
                <feature.icon className="h-7 w-7 text-medical" strokeWidth={1.75} />
              </div>
              <h3 className="text-xl font-heading font-bold text-primary mb-3 leading-snug">
                {feature.name}
              </h3>
              <p className="text-text-secondary text-base leading-relaxed flex-grow">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Patient Testimonials */}
        <div className="mt-12 md:mt-16 flex md:grid md:grid-cols-3 gap-6 lg:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {genesisData.testimonials.map((testimonial, idx) => (
            <div
              key={testimonial.name}
              style={{ transitionDelay: `${(idx % 4) * 90}ms` }}
              className="reveal card-hover snap-start shrink-0 w-[85vw] max-w-[340px] md:w-auto md:max-w-none bg-slate-50/80 rounded-2xl p-7 border border-border/60 shadow-sm flex flex-col h-full"
            >
              <div className="flex items-center gap-0.5 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-base text-slate-700 italic leading-relaxed flex-grow mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between gap-3">
                <span className="font-heading font-bold text-primary text-sm">
                  {testimonial.name}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary shrink-0">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white border border-border/70 text-[10px] font-bold leading-none shadow-sm">
                    <span className="bg-gradient-to-tr from-[#4285F4] via-[#EA4335] to-[#34A853] bg-clip-text text-transparent">G</span>
                  </span>
                  Google review
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
