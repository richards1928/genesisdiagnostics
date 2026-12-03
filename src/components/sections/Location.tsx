import { MapPin, Phone, Clock, Navigation, Stethoscope } from 'lucide-react';
import { genesisData } from '../../data/genesis';

interface LocationProps {
  showHomeCollection?: boolean;
  showBottomCta?: boolean;
  headingAs?: 'h1' | 'h2';
}

export function Location({
  showHomeCollection = true,
  showBottomCta = true,
  headingAs = 'h1',
}: LocationProps) {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(genesisData.address)}`;
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(genesisData.address)}&output=embed`;
  const phoneLink = `tel:${genesisData.phone.replace(/\s+/g, '')}`;
  const SectionHeading = headingAs;
  const SubHeading = headingAs === 'h1' ? 'h2' : 'h3';

  return (
    <section id="location-section" className="py-24 bg-[#F5FCFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Contact Hero */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <SectionHeading className="text-4xl md:text-5xl font-heading font-extrabold text-primary mb-6 tracking-tight">
            Contact Genesis Diagnostic
          </SectionHeading>
          <p className="text-lg text-slate-600 leading-relaxed">
            Visit us in Gokul Plots or call us for diagnostic test enquiries and sample collection.
          </p>
        </div>

        <div className={`grid grid-cols-1 ${showHomeCollection ? 'lg:grid-cols-3' : 'lg:grid-cols-2'} gap-8 ${showBottomCta ? 'mb-16' : ''}`}>

          {/* Contact Info Card */}
          <div
            style={{ transitionDelay: '0ms' }}
            className="reveal card-hover bg-white rounded-3xl p-6 xl:p-8 border border-border/60 shadow-sm flex flex-col h-full"
          >
            <div className="space-y-8 flex-grow mb-8">
              <div className="flex items-start">
                <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center flex-shrink-0 glow-red">
                  <MapPin className="h-6 w-6 text-medical" />
                </div>
                <div className="ml-5">
                  <SubHeading className="text-lg font-heading font-bold text-primary mb-1">Address</SubHeading>
                  <p className="text-slate-600 leading-relaxed">
                    660, 9th Phase, Venkata Ramana Colony,<br />
                    Gokul Plots, Hyderabad, Telangana 500085
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center flex-shrink-0 glow-red">
                  <Phone className="h-6 w-6 text-medical" />
                </div>
                <div className="ml-5">
                  <SubHeading className="text-lg font-heading font-bold text-primary mb-1">Phone</SubHeading>
                  <a href={phoneLink} className="text-slate-600 leading-relaxed hover:text-medical transition-colors text-lg font-medium block">
                    +91 97015 52056
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center flex-shrink-0 glow-red">
                  <Clock className="h-6 w-6 text-medical" />
                </div>
                <div className="ml-5">
                  <SubHeading className="text-lg font-heading font-bold text-primary mb-1">Timing</SubHeading>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    {genesisData.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-border/60 flex flex-col sm:flex-row gap-3">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn flex-1 bg-white text-primary border border-border/80 hover:bg-slate-50 flex items-center justify-center px-3 py-3 h-12 rounded-xl shadow-sm whitespace-nowrap text-xs xl:text-sm font-semibold"
              >
                <Navigation className="mr-1.5 h-4 w-4 flex-shrink-0" />
                Get Directions
              </a>
              <a
                href={phoneLink}
                className="btn flex-1 bg-medical text-white hover:bg-medical/90 flex items-center justify-center px-3 py-3 h-12 rounded-xl glow-red-hover transition-all border border-transparent whitespace-nowrap text-xs xl:text-sm font-semibold"
              >
                <Phone className="mr-1.5 h-4 w-4 flex-shrink-0" />
                Call Now
              </a>
            </div>
          </div>

          {/* Embedded Google Map Card */}
          <div
            style={{ transitionDelay: '90ms' }}
            className="reveal card-hover bg-white rounded-3xl p-6 xl:p-8 border border-border/60 shadow-sm flex flex-col h-full"
          >
            <div className="relative flex-grow w-full min-h-[320px] rounded-2xl overflow-hidden bg-slate-100 mb-6">
              <iframe
                title="Genesis Diagnostics & Imaging Centre Location"
                src={mapEmbedUrl}
                className="absolute inset-0 w-full h-full border-0 rounded-2xl"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="mt-auto">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 h-12 rounded-xl bg-slate-50 border border-border/80 text-primary hover:bg-slate-100 hover:text-medical transition-colors text-sm font-semibold shadow-sm w-full whitespace-nowrap"
              >
                <Navigation className="mr-2 h-4 w-4 text-medical flex-shrink-0" />
                Open in Google Maps
              </a>
            </div>
          </div>

          {/* Home Sample Collection */}
          {showHomeCollection && (
            <div
              style={{ transitionDelay: '180ms' }}
              className="reveal card-hover bg-white rounded-3xl p-6 xl:p-8 border border-border/60 shadow-sm flex flex-col h-full items-center text-center"
            >
              <div className="w-16 h-16 bg-medical/10 rounded-2xl flex items-center justify-center mb-6 glow-red flex-shrink-0">
                <Stethoscope className="w-8 h-8 text-medical" />
              </div>
              <SubHeading className="text-2xl font-heading font-extrabold text-primary mb-4">Home Sample Collection</SubHeading>
              <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                Get your samples collected safely and conveniently from the comfort of your home, with easy scheduling and professional support.
              </p>

              <div className="mt-auto w-full flex flex-col gap-6">
                <div className="bg-[#F5FCFE] w-full p-5 rounded-2xl border border-medical/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-16 h-16 bg-medical/5 rounded-bl-full"></div>
                  <div className="flex flex-col space-y-3 relative z-10">
                    <div className="flex justify-between items-center border-b border-medical/10 pb-3">
                      <span className="font-bold text-primary">Within 3 km</span>
                      <span className="font-extrabold text-medical text-lg bg-white px-3 py-1 rounded-lg border border-medical/20 shadow-sm">FREE</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                      <span className="font-medium text-primary">Beyond 3 km</span>
                      <span className="font-bold text-primary text-lg">₹200</span>
                    </div>
                  </div>
                </div>

                <a href={phoneLink} className="btn bg-medical hover:bg-medical/90 text-white w-full h-12 rounded-xl border border-transparent glow-red-hover transition-all font-semibold whitespace-nowrap">
                  Call for Home Sample Collection
                </a>
              </div>
            </div>
          )}

        </div>

        {/* Bottom CTA */}
        {showBottomCta && (
          <div className="reveal mt-12 bg-primary text-white rounded-3xl p-8 md:p-12 shadow-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
            <div className="max-w-2xl">
              <SubHeading className="text-2xl md:text-3xl font-heading font-extrabold text-white mb-2">
                Have a question about a test?
              </SubHeading>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                Call Genesis Diagnostic for enquiries about available tests and services.
              </p>
            </div>
            <div className="flex-shrink-0">
              <a href={phoneLink} className="btn bg-medical hover:bg-medical/90 text-white border-0 px-8 py-4 rounded-xl glow-red-hover transition-all inline-flex items-center justify-center font-bold w-full sm:w-auto whitespace-nowrap">
                <Phone className="mr-2 h-5 w-5 flex-shrink-0" />
                Call +91 97015 52056
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
