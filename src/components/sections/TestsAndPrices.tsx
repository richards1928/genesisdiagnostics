import { Droplet, ScanLine, FlaskConical } from 'lucide-react';
import { genesisData } from '../../data/genesis';
import { HomeCollectionBanner } from './HomeCollectionBanner';

export function TestsAndPrices() {
  const renderTestList = (tests: { name: string; price: number }[]) => (
    <div className="divide-y divide-border/50 h-full">
      {tests.map((test, idx) => (
        <div key={idx} className="flex justify-between items-center px-6 py-4 hover:bg-slate-50/40 transition-colors group">
          <span className="font-medium text-primary text-base pr-4">{test.name}</span>
          <span className="font-bold text-primary text-lg flex-shrink-0">₹{test.price}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section id="tests" className="py-24 bg-[#F5FCFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="reveal text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-primary mb-6">
            Tests & Prices
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our available diagnostic tests and transparent pricing.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
        {/* Blood Tests (Full Width) */}
        <div className="reveal bg-white rounded-3xl shadow-sm border border-border/80 overflow-hidden mb-8 md:mb-12">
          <div className="flex items-center px-6 md:px-8 py-5 md:py-6 bg-slate-50 border-b border-border/60">
            <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center mr-4 flex-shrink-0 glow-red">
              <Droplet className="w-6 h-6 text-medical" />
            </div>
            <h3 className="text-2xl font-heading font-extrabold text-primary">Blood Tests</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:divide-x divide-border/50">
            <div className="divide-y divide-border/50">
              {genesisData.testsAndPrices.blood.filter((_, i) => i % 2 === 0).map((test, idx) => (
                <div key={idx} className="flex justify-between items-center px-6 md:px-8 py-4 hover:bg-slate-50/40 transition-colors group">
                  <span className="font-medium text-primary text-base md:text-lg pr-4">{test.name}</span>
                  <span className="font-bold text-primary text-lg flex-shrink-0">₹{test.price}</span>
                </div>
              ))}
            </div>
            <div className="divide-y divide-border/50 border-t lg:border-t-0 border-border/50">
              {genesisData.testsAndPrices.blood.filter((_, i) => i % 2 !== 0).map((test, idx) => (
                <div key={idx} className="flex justify-between items-center px-6 md:px-8 py-4 hover:bg-slate-50/40 transition-colors group">
                  <span className="font-medium text-primary text-base md:text-lg pr-4">{test.name}</span>
                  <span className="font-bold text-primary text-lg flex-shrink-0">₹{test.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lower Grid: Radiology and Urine Tests */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Radiology */}
          <div
            style={{ transitionDelay: '0ms' }}
            className="reveal card-hover bg-white rounded-3xl shadow-sm border border-border/80 overflow-hidden flex flex-col h-full"
          >
            <div className="flex items-center px-6 py-5 bg-slate-50 border-b border-border/60">
              <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center mr-4 flex-shrink-0 glow-red">
                <ScanLine className="w-6 h-6 text-medical" />
              </div>
              <h3 className="text-xl font-heading font-extrabold text-primary">Radiology</h3>
            </div>
            <div className="flex-grow">
              {renderTestList(genesisData.testsAndPrices.radiology)}
            </div>
          </div>

          {/* Urine */}
          <div
            style={{ transitionDelay: '90ms' }}
            className="reveal card-hover bg-white rounded-3xl shadow-sm border border-border/80 overflow-hidden flex flex-col h-full"
          >
            <div className="flex items-center px-6 py-5 bg-slate-50 border-b border-border/60">
              <div className="w-12 h-12 rounded-xl bg-medical/10 flex items-center justify-center mr-4 flex-shrink-0 glow-red">
                <FlaskConical className="w-6 h-6 text-medical" />
              </div>
              <h3 className="text-xl font-heading font-extrabold text-primary">Urine Tests</h3>
            </div>
            <div className="flex-grow">
              {renderTestList(genesisData.testsAndPrices.urine)}
            </div>
          </div>

        </div>
        </div>

        {/* Bottom CTA: Home Sample Collection */}
        <div className="mt-16">
          <HomeCollectionBanner embedded />
        </div>

      </div>
    </section>
  );
}
