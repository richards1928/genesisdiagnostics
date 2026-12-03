import { useEffect } from 'react';
import { Hero } from '../components/sections/Hero';
import { StatsStrip } from '../components/sections/StatsStrip';
import { WhyGenesis } from '../components/sections/WhyGenesis';
import { HomeCollectionBanner } from '../components/sections/HomeCollectionBanner';
import { Location } from '../components/sections/Location';

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';


function WhatWeOffer() {
  const offerings = [
    {
      title: "Diagnostic Tests",
      description: "Access routine blood and urine testing for everyday health assessments and diagnostic needs. Our diagnostic testing services cover commonly requested laboratory investigations in a convenient and accessible setting.",
      image: "/assets/what-we-offer-diagnostic-testing.webp",
      width: 900,
      height: 502,
      categories: ["Blood Tests", "Urine Tests"],
      ctaText: "Explore Tests",
      link: "/tests",
      altText: "Diagnostic laboratory testing at Genesis Diagnostic"
    },
    {
      title: "Radiology Services",
      description: "Access radiology services for routine imaging and diagnostic evaluation. Genesis Diagnostics provides X-ray imaging services for commonly requested radiological examinations.",
      image: "/assets/what-we-offer-radiology.webp",
      width: 900,
      height: 502,
      categories: ["Radiology Services"],
      ctaText: "Explore Services",
      link: "/services",
      altText: "Diagnostic imaging and radiology services"
    },
    {
      title: "Genetic Tests",
      description: "Access advanced genetic and molecular testing services through our collaboration with Progenics Laboratories Pvt. Ltd. The service portfolio includes advanced sequencing, targeted gene panels, molecular diagnostics, molecular cytogenetics, and microbiome testing.",
      image: "/assets/advanced-genetic-testing.webp",
      width: 900,
      height: 672,
      categories: ["Genetic & Molecular Tests"],
      ctaText: "Explore Genetic Tests",
      link: "/advanced-genetic-tests",
      altText: "Genetic testing at Genesis Diagnostic"
    },
    {
      title: "Home Sample Collection",
      description: "Get your samples collected safely and conveniently from the comfort of your home, with easy scheduling and professional support.",
      image: "/assets/what-we-offer-sample-collection.webp",
      width: 900,
      height: 502,
      categories: ["Home Sample Collection"],
      ctaText: "Contact Genesis",
      link: "/contact",
      altText: "Professional sample collection at Genesis Diagnostic"
    }
  ];

  return (
    <section className="py-20 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-primary mb-4 uppercase">What We Offer</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Diagnostic testing, imaging and sample collection services at Genesis Diagnostic.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {offerings.map((item, idx) => (
            <div
              key={idx}
              style={{ transitionDelay: `${(idx % 4) * 90}ms` }}
              className="reveal card-hover bg-white rounded-2xl border border-border/60 shadow-sm flex flex-col h-full overflow-hidden group"
            >
              <div className="w-full aspect-[16/9] overflow-hidden bg-slate-100 flex-shrink-0">
                <img 
                  src={item.image} 
                  alt={item.altText} 
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-heading font-bold text-primary mb-4">{item.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow leading-relaxed">{item.description}</p>
                
                <div className="mt-auto pt-4 border-t border-border/40 flex flex-col">
                  {item.categories.length > 0 && (
                    <ul className="mb-6 space-y-2.5 min-h-[3.25rem]">
                      {item.categories.map((cat, i) => (
                        <li key={i} className="flex items-center text-sm font-medium text-slate-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-medical mr-3 flex-shrink-0"></span>
                          {cat}
                        </li>
                      ))}
                    </ul>
                  )}
                  
                  <Link to={item.link} className="inline-flex items-center font-bold text-primary hover:text-medical transition-colors group/btn">
                    {item.ctaText}
                    <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col items-center">
          <Link to="/tests" className="btn bg-primary hover:bg-primary/90 text-white border-0 px-8 py-4 rounded-xl shadow-sm transition-all w-full sm:w-auto justify-center flex">
            View All Tests & Prices <ArrowRight className="ml-2 w-5 h-5 inline" />
          </Link>
        </div>
      </div>
    </section>
  );
}





function AdvancedDiagnosticsPreview() {
  return (
    <section className="py-20 bg-primary text-white relative overflow-hidden">
      <div
        className="absolute inset-y-0 right-0 w-full md:w-[45%] opacity-30 pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 40%)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%)',
        }}
      >
        <img src="/assets/home-dna-bg.webp" alt="" width={900} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover object-center mix-blend-screen" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl reveal">
          <div className="eyebrow-dark mb-4">
            Genetic & Molecular Tests
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">
            Genomic, Molecular & Microbiome Testing
          </h2>
          <p className="text-slate-300 text-lg mb-10 leading-relaxed">
            Advanced genetic and molecular testing services provided in collaboration with Progenics Laboratories Pvt.Ltd.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
            <div className="border-l-2 border-medical pl-4">
              <h3 className="font-bold mb-1">Genomic Tests</h3>
              <p className="text-sm text-slate-300">Sequencing & Panels</p>
            </div>
            <div className="border-l-2 border-medical pl-4">
              <h3 className="font-bold mb-1">Molecular</h3>
              <p className="text-sm text-slate-300">Oncology & Infectious</p>
            </div>
            <div className="border-l-2 border-medical pl-4">
              <h3 className="font-bold mb-1">Microbiome</h3>
              <p className="text-sm text-slate-300">Gut & Preventive</p>
            </div>
          </div>
          <Link to="/advanced-genetic-tests" className="btn bg-medical hover:bg-medical/90 text-white border-0 glow-red-hover inline-flex items-center justify-center w-full sm:w-auto transition-all">
            Explore Genetic Tests
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  useEffect(() => {
    document.title = "Genesis Diagnostic | Diagnostic Centre in Gokul Plots, Hyderabad";
  }, []);

  return (
    <>
      <Hero />
      <StatsStrip />
      <WhatWeOffer />
      <AdvancedDiagnosticsPreview />
      <WhyGenesis />
      <HomeCollectionBanner />
      <Location showHomeCollection={false} showBottomCta={false} headingAs="h2" />
    </>
  );
}
