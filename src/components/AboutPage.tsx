import React from 'react';
import { ShieldCheck, Award, Users2, Sun, HeartHandshake, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-900 font-sans py-16 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="max-w-3xl mb-16">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            Who We Are
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            About URJACON SOLAR
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            We are a premier renewable energy developer dedicated to helping residential, industrial, and commercial properties smoothly transition to high-yield solar energy.
          </p>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-display font-black text-2.5xl sm:text-3.5xl text-gray-950">
              Our Vision for Clean Energy
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              URJACON SOLAR stands at the forefront of the green energy transition. By engineering custom structures, using strictly ALMM-approved domestic solar modules, and managing complete net metering clearances, we ensure that switching to solar is 100% stress-free.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#FF9800] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-950 text-sm">Strict Quality Materials</h4>
                  <p className="text-gray-500 text-xs mt-1">We procure from India's top Tier-1 solar panel manufacturers.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-[#FF9800] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-gray-950 text-sm">Turnkey Implementation</h4>
                  <p className="text-gray-500 text-xs mt-1">From initial layout mockups to physical testing, we manage everything.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-[32px] overflow-hidden border border-gray-150 h-[300px] shadow-md relative">
              <img
                src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=600"
                alt="Solar Panels on Roof"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                }}
              />
            </div>
          </div>
        </div>

        {/* Corporate stats */}
        <div className="bg-[#FFF8E1] border border-[#FDB813]/20 rounded-3xl p-8 sm:p-12 text-center grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-3xl sm:text-4.5xl font-black text-[#FF9800] font-mono">15,000+</span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider block mt-1">Rooftops Installed</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4.5xl font-black text-[#FF9800] font-mono">45 MW+</span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider block mt-1">Combined Capacity</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4.5xl font-black text-[#FF9800] font-mono">100%</span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider block mt-1">Subsidy Approval</span>
          </div>
          <div>
            <span className="block text-3xl sm:text-4.5xl font-black text-[#FF9800] font-mono">25 Yrs</span>
            <span className="text-[10px] text-amber-900 font-bold uppercase tracking-wider block mt-1">Output Guarantee</span>
          </div>
        </div>

      </div>
    </div>
  );
}
