import { AdvancedDiagnostics } from '../components/sections/AdvancedDiagnostics';
import { useEffect } from 'react';
import { ArrowRight, Phone, MapPin, Globe } from 'lucide-react';

function AdvancedGeneticTestsHero() {
  return (
    <section 
      className="relative w-full min-h-[550px] sm:min-h-[500px] md:min-h-0 md:h-[550px] lg:h-[600px] flex items-center overflow-hidden -mt-[1px] py-20 md:py-0"
    >
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-[position:80%_center] md:bg-center hero-bg-zoom pointer-events-none"
        style={{ backgroundImage: "url('/assets/genesis-advanced-diagnostics-hero.webp')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_50%,rgba(210,15,17,0.08),transparent_60%)] z-0 mix-blend-screen"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B2239]/70 via-[#0B2239]/80 to-[#0B2239]/95 pointer-events-none md:hidden"></div>
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#0B2239]/90 via-[#0B2239]/50 to-transparent pointer-events-none hidden md:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-xl">
          <div className="hero-headline-enter">
            <div className="eyebrow-dark mb-4">
              Advanced Genetic, Molecular & Genomic Testing
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-tight mb-6">
              Advanced Genetic Tests
            </h1>
          </div>
          
          <p className="hero-fade-up hero-delay-1 text-lg text-slate-100 leading-relaxed max-w-lg mb-8">
            Advanced genetic and molecular testing services provided in collaboration with Progenics Laboratories Pvt.Ltd.
          </p>

          <div className="hero-fade-up hero-delay-2 flex flex-col sm:flex-row gap-4">
            <a href="#test-catalogue" className="btn bg-medical hover:bg-medical/90 text-white border-0 flex items-center justify-center group w-full sm:w-auto glow-red-hover transition-all">
              Explore Tests
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="tel:+919701552056" 
              className="btn bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm flex items-center justify-center transition-all w-full sm:w-auto"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}


function WhatAreAdvancedTests() {
  return (
    <section className="py-20 bg-[#F5FCFE] border-y border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col justify-center reveal">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary mb-6">
              Advanced Genetic & Molecular Testing
            </h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed mb-8">
              <p>
                Understand your health at a deeper level with advanced genetic and molecular testing, provided in collaboration with Progenics Laboratories Pvt. Ltd.
              </p>
              <p>
                Our range of tests helps doctors and individuals gain valuable insights into genetic conditions, disease risks, molecular changes, and the microbiome.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="font-heading font-bold text-primary text-lg mb-3">Our services include:</h3>
              <p className="text-slate-600 leading-relaxed">
                Advanced Sequencing <span className="text-medical/50 mx-1">|</span> Targeted Gene Panels <span className="text-medical/50 mx-1">|</span> Molecular Diagnostics <span className="text-medical/50 mx-1">|</span> Molecular Cytogenetics <span className="text-medical/50 mx-1">|</span> Microbiome Testing
              </p>
            </div>

            <div className="mb-10">
              <p className="text-primary font-medium italic text-lg">
                For Better insights. Personalised understanding. Informed healthcare decisions.
              </p>
            </div>

            <div>
              <a href="#test-catalogue" className="inline-flex items-center text-medical font-bold hover:text-medical/80 transition-colors group">
                Explore Testing Categories 
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
          <div className="reveal relative rounded-3xl overflow-hidden shadow-sm border border-white/50 aspect-[4/3] md:aspect-auto md:h-[500px]" style={{ transitionDelay: '90ms' }}>
            <img 
              src="/assets/advanced-genetic-testing.webp" 
              alt="Advanced Genetic Testing visual representation" 
              width={900}
              height={672}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function NutritionistProfileSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12 reveal">
          <h2 className="text-3xl font-heading font-bold text-primary">
            Nutrition & Gut Microbiome Support
          </h2>
          <p className="text-slate-600 mt-4 max-w-2xl mx-auto text-lg">
            Specialised guidance with a focus on gut microbiome and nutrition.
          </p>
        </div>

        <div className="reveal card-hover max-w-5xl mx-auto bg-[#F5FCFE] border border-border/60 rounded-3xl p-8 md:p-12 shadow-sm relative overflow-hidden">
          <img 
            src="/assets/gut-microbiome.webp" 
            alt="" 
            aria-hidden="true"
            width={900}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute -right-[2%] -bottom-[2%] w-[45%] md:w-[30%] max-w-[220px] h-auto object-contain mix-blend-multiply opacity-[0.14] pointer-events-none z-0"
          />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center shadow-sm flex-shrink-0">
              <span className="text-3xl font-heading font-bold text-white">AB</span>
            </div>
            
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-heading font-extrabold text-primary mb-2">Anusha Bobbili</h3>
              <p className="text-xl text-medical font-medium mb-1">Functional Nutritionist</p>
              <p className="text-slate-600 mb-6">Specialises in Gut Microbiome</p>
              
              <div className="inline-flex items-center px-4 py-2 bg-white rounded-lg border border-border shadow-sm">
                <span className="font-semibold tracking-wide text-primary">MSc Food and Nutrition <span className="text-medical font-bold ml-1">(Gold Medalist)</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function PartneredNetworkSection() {
  return (
    <section className="py-20 bg-white border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center justify-center p-3 bg-medical/10 rounded-full mb-4 glow-red">
            <Globe className="w-8 h-8 text-medical" />
          </div>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary mb-4">
            Our Networks
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Genesis Diagnostics & Imaging Centre is part of a partnered network supporting access to advanced genetic and molecular testing services.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="reveal card-hover bg-[#F5FCFE] border border-border/60 rounded-3xl p-8 md:p-12 shadow-sm text-center flex flex-col items-center gap-6">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center border border-border/50 shadow-sm flex-shrink-0">
              <MapPin className="w-10 h-10 text-medical" />
            </div>
            
            <div className="flex flex-col items-center w-full">
              <h3 className="text-2xl font-heading font-bold text-primary mb-5 md:mb-6">
                Hyderabad — Partnered Hub
              </h3>
              
              <div className="mb-5 md:mb-6 w-48 sm:w-56 md:w-64">
                <img 
                  src="/assets/progenics-logo.png" 
                  alt="Progenics Laboratories" 
                  width={512}
                  height={144}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain mx-auto"
                />
              </div>

              <p className="text-slate-600 mb-2 max-w-lg mx-auto leading-relaxed">
                Advanced genetic and molecular testing services in collaboration with Progenics Laboratories Pvt.Ltd.
              </p>
            </div>
            
            <div className="mt-2 w-full sm:w-auto">
              <a 
                href="https://www.progenicslabs.com/our-networks/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn bg-primary hover:bg-primary/90 text-white border-0 shadow-sm flex items-center justify-center px-8 py-3 transition-all w-full sm:w-auto"
              >
                View Our Network
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export function AdvancedDiagnosticsPage() {
  useEffect(() => {
    document.title = "Advanced Genetic Tests | Genesis Diagnostic";
  }, []);

  return (
    <>
      <AdvancedGeneticTestsHero />
      <WhatAreAdvancedTests />
      <div id="test-catalogue">
        <AdvancedDiagnostics />
      </div>
      <PartneredNetworkSection />
      <NutritionistProfileSection />
    </>
  );
}
