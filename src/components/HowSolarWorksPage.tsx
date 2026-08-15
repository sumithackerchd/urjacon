/// <reference types="react" />
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, ArrowRight, Zap, RefreshCw, Home, ShieldCheck, TrendingDown, ArrowDownCircle } from 'lucide-react';

export default function HowSolarWorksPage() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      title: 'Sunlight Hits Solar Panels',
      subtitle: 'Photons hit solar cells, stimulating current.',
      description: 'The high efficiency silicon monocrystalline panels mounted on your rooftop absorb radiant solar energy. Photons strike the semiconductor material, creating a Direct Current (DC) electrical load immediately.',
      icon: Sun,
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800',
      badge: 'Step 1: Photo-Voltaic Absorption',
      flowtext: 'High-voltage Direct Current (DC) flows toward the inverter.'
    },
    {
      title: 'Solar Inverter Converts Power',
      subtitle: 'Converting DC power to clean household AC.',
      description: 'Since domestic household appliances run exclusively on Alternating Current (AC), our state-of-the-art intelligent string or micro inverter converts the raw high-voltage DC energy into stable 230V clean AC power.',
      icon: RefreshCw,
      image: 'https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=800',
      badge: 'Step 2: Smart Current Conversion',
      flowtext: 'Synchronized AC power flows directly into your home mains distribution board.'
    },
    {
      title: 'Home Uses Clean Solar Electricity',
      subtitle: 'Clean power directly drives active home appliances.',
      description: 'Your home automatically prioritizes clean solar energy over the state grid supply. It powers heavy loads like air conditioners, geysers, light bulbs, and televisions with zero carbon footprints.',
      icon: Home,
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
      badge: 'Step 3: Domestic Priority Distribution',
      flowtext: 'Surplus generation bypasses home appliances and flows toward the smart meter.'
    },
    {
      title: 'Extra Power Exported to Grid',
      subtitle: 'Bi-directional net metering registers exported units.',
      description: 'During peak sunshine hours, your home generation often exceeds consumption. The surplus current is automatically exported back into your state DISCOM grid, spinning your smart net-meter in reverse.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800',
      badge: 'Step 4: Bi-directional Grid Feed',
      flowtext: 'DISCOM smart grid registers active unit export credits.'
    },
    {
      title: 'Electricity Bill Automatically Reduces',
      subtitle: 'Watch your electric utility bill drop to near-zero.',
      description: 'At the end of the monthly billing cycle, your state utility DISCOM subtracts your exported units from your imported units. You only pay for the net units consumed, resulting in savings up to 90%.',
      icon: TrendingDown,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800',
      badge: 'Step 5: Grid Settlement & Savings',
      flowtext: 'Direct Benefit Transfer credits arrive in your bank account.'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#061A2E] text-slate-800 dark:text-slate-100 min-h-[85vh] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Absolute backgrounds spotlight glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Title Block */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-100 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 text-amber-700 dark:text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
          <Zap className="h-4 w-4 text-amber-500" /> SOLAR ENERGY ARCHITECTURE
        </span>
        <h2 className="font-display font-black text-3.5xl md:text-5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-none">
          How Clean Solar Power Works
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
          Understand the clean, physical sequence from active photons hitting silicon cells to smart grid reversals on your electricity bill.
        </p>
      </div>

      {/* Step Navigation Bar (Interactive Dots) */}
      <div className="max-w-4xl mx-auto mb-12 flex items-center justify-between bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-850 p-4 rounded-2xl relative z-10 shadow-sm">
        {steps.map((step, idx) => {
          const IconComponent = step.icon;
          const isActive = idx === activeStep;

          return (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`flex flex-col sm:flex-row items-center gap-2 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/10 scale-105'
                  : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-900'
              }`}
            >
              <div className={`p-2 rounded-lg ${isActive ? 'bg-slate-950 text-amber-400' : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300'}`}>
                <IconComponent className="h-4 w-4" />
              </div>
              <span className="text-xs font-mono font-bold hidden md:inline">0{idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Main Stepper Layout Container */}
      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch"
          >
            
            {/* Left Column: Illustrative High-Fidelity Unsplash Solar Image */}
            <div className="md:col-span-5 relative rounded-3xl overflow-hidden min-h-[250px] md:min-h-[350px] border border-slate-200 dark:border-slate-800 shadow-md">
              <img
                src={steps[activeStep].image}
                alt={steps[activeStep].title}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.onerror = null;
                  target.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                }}
              />
              {/* Overlapping spotlight overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent dark:from-[#061A2E]/90" />
              <div className="absolute bottom-6 left-6 right-6 text-left">
                <span className="bg-amber-500 text-slate-950 text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-md">
                  Active Simulation
                </span>
              </div>
            </div>

            {/* Right Column: Descriptions & Flow Lines */}
            <div className="md:col-span-7 bg-white dark:bg-[#061A2E]/95 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-md text-left">
              
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-emerald-600 dark:text-[#00C853] uppercase tracking-widest font-black block">
                    {steps[activeStep].badge}
                  </span>
                  <h3 className="font-display font-black text-slate-900 dark:text-white text-xl sm:text-2xl mt-2 leading-tight">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-300 text-xs sm:text-sm mt-1 font-medium">
                    {steps[activeStep].subtitle}
                  </p>
                </div>

                <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold">
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Connected flow direction indicator */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-850">
                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-850 p-4 rounded-xl">
                  <div className="p-2 bg-emerald-50 dark:bg-[#00C853]/10 rounded-lg text-emerald-600 dark:text-[#00C853] animate-pulse">
                    <ArrowDownCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block font-bold">Energy Routing Line</span>
                    <span className="text-xs text-slate-600 dark:text-slate-300 leading-normal block font-medium">
                      {steps[activeStep].flowtext}
                    </span>
                  </div>
                </div>

                {/* Bottom Stepper actions */}
                <div className="flex items-center justify-between mt-6">
                  <button
                    onClick={() => setActiveStep((prev: number) => (prev > 0 ? prev - 1 : steps.length - 1))}
                    className="text-xs font-mono font-bold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                  >
                    &larr; Prev Step
                  </button>

                  <button
                    onClick={() => setActiveStep((prev: number) => (prev < steps.length - 1 ? prev + 1 : 0))}
                    className="bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    Next Sequence <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>
      </div>

    </div>
  );
}
