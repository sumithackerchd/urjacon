import React from 'react';
import { Building2, TrendingUp, Cpu, Award, ShieldCheck, Mail, ArrowRight, Zap, Coins } from 'lucide-react';

interface IndustrialPageProps {
  onBookSurveyClick: () => void;
}

export default function IndustrialPage({ onBookSurveyClick }: IndustrialPageProps) {
  const specs = [
    {
      title: "CAPEX Solar Model",
      desc: "Buy the entire asset upfront. Claim 40% accelerated depreciation in year 1 and secure the lowest absolute cost per unit.",
      roi: "ROI in 3 - 3.5 Years",
      suitability: "Best for cash-rich companies seeking maximal long-term ROI."
    },
    {
      title: "OPEX / RESCO Model",
      desc: "Zero upfront capital investment. A third-party investor installs the system, and you buy clean solar power at 40% lower tariffs.",
      roi: "Immediate Operational Savings",
      suitability: "Best for factories wanting green certificates without asset management."
    }
  ];

  const caseStudies = [
    {
      company: "Ganga Textile Industries, Noida",
      capacity: "450 kW Rooftop",
      savings: "₹32 Lakhs Saved Annually",
      type: "CAPEX Model"
    },
    {
      company: "Purvanchal Cold Storage, Gorakhpur",
      capacity: "1.2 MW Solar Park Integration",
      savings: "₹88 Lakhs Saved Annually",
      type: "Hybrid Grid Synergy"
    }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans py-16 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-16">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            Mega-Scale Solar
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            Commercial & Industrial Solar
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            Cut operating expenses, offset carbon taxes, and build a sustainable brand using our high-yield megawatt-scale engineering solutions.
          </p>
        </div>

        {/* Highlight Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-2.5xl sm:text-3.5xl text-gray-950">
              Why Corporate Houses Switch to Solar
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              Industrial facilities suffer from high tariff slabs (often ₹8.5+ per unit). By installing an on-site rooftop system, your generation cost drops to under <strong className="text-gray-900">₹2.20 per unit</strong>, yielding substantial balance-sheet enhancements.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-gray-100 rounded-2xl p-5 bg-[#F8FAFC]">
                <Cpu className="h-6 w-6 text-[#FF9800] mb-2" />
                <h4 className="font-bold text-gray-950 text-sm">Open Access & Net Meter</h4>
                <p className="text-gray-500 text-xs mt-1">Directly export megawatt-scale power back into high-tension lines.</p>
              </div>
              <div className="border border-gray-100 rounded-2xl p-5 bg-[#F8FAFC]">
                <TrendingUp className="h-6 w-6 text-[#FF9800] mb-2" />
                <h4 className="font-bold text-gray-950 text-sm">Tax Depreciation Incentives</h4>
                <p className="text-gray-500 text-xs mt-1">Accelerated tax write-offs for green energy machinery.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FFF8E1] border-2 border-[#FDB813]/30 rounded-[32px] p-8 text-center space-y-6 shadow-md">
              <Building2 className="h-12 w-12 text-[#FF9800] mx-auto" />
              <h3 className="font-display font-black text-xl text-gray-950">Free Industrial Feasibility Audit</h3>
              <p className="text-gray-600 text-xs font-semibold">
                Our design engineers will review your high-tension logs and create a full single-line structural blueprint.
              </p>
              <button
                onClick={onBookSurveyClick}
                className="w-full bg-gray-900 hover:bg-black text-white font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Inquire Industrial Solar &rarr;
              </button>
            </div>
          </div>
        </div>

        {/* CAPEX vs OPEX Models */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-display font-black text-2.5xl text-gray-950">Investment Models</h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1">Choose the financial path that aligns with your capital objectives.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specs.map((spec, i) => (
              <div key={i} className="border border-gray-100 rounded-3xl p-8 bg-white shadow-sm hover:shadow-md hover:border-[#FDB813]/20 transition-all text-left flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="bg-[#FFF8E1] text-amber-800 text-[9px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    {spec.roi}
                  </span>
                  <h3 className="font-display font-black text-xl text-gray-900">{spec.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{spec.desc}</p>
                </div>
                <div className="border-t border-gray-50 pt-4 mt-6 text-xs text-gray-500 font-bold uppercase">
                  ⚡ {spec.suitability}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Case Studies */}
        <div>
          <h2 className="font-display font-black text-2.5xl text-gray-950 mb-8">Corporate Case Studies</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {caseStudies.map((study, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl p-6 bg-[#F8FAFC] flex flex-col justify-between items-start">
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block">{study.type}</span>
                  <h4 className="font-bold text-gray-950 text-base">{study.company}</h4>
                  <p className="text-gray-600 text-xs">Total Rooftop Allocation: <strong className="text-gray-900">{study.capacity}</strong></p>
                </div>
                <span className="mt-4 bg-green-50 text-green-700 text-xs font-mono font-bold px-3 py-1 rounded-lg">
                  {study.savings}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
