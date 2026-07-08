import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { IndianRupee, Sun, ShieldCheck, Zap, ArrowRight, HelpCircle, Info, Sparkles, Loader2 } from 'lucide-react';

// Reusable fluid 60fps RequestAnimationFrame Counter for precise visual metrics
function AnimatedCounter({ value, prefix = "₹", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = displayValue;
    const endValue = value;
    const duration = 1200; // 1.2s smooth interpolation

    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Quartic ease out curve
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(easeProgress * (endValue - startValue) + startValue);
      setDisplayValue(current);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <>{prefix}{displayValue.toLocaleString('en-IN')}{suffix}</>;
}

interface SolarCalculatorPageProps {
  onCalculateComplete?: (capacity: number, monthlyBill: number, roofArea: number) => void;
  onNavigateToBooking: () => void;
}

export default function SolarCalculatorPage({ onCalculateComplete, onNavigateToBooking }: SolarCalculatorPageProps) {
  // Inputs
  const [monthlyBill, setMonthlyBill] = useState<number>(3500);
  const [state, setState] = useState<string>('Uttar Pradesh');
  const [systemKw, setSystemKw] = useState<number>(3);
  const [roofArea, setRoofArea] = useState<number>(400);

  // Output State
  const [subsidy, setSubsidy] = useState<number>(108000);
  const [monthlySaving, setMonthlySaving] = useState<number>(5400);
  const [lifetimeSaving, setLifetimeSaving] = useState<number>(1620000);
  const [installationCost, setInstallationCost] = useState<number>(174000);
  const [customerFinalCost, setCustomerFinalCost] = useState<number>(66000);
  const [monthlyUnitGen, setMonthlyUnitGen] = useState<number>(360);

  // Calculation interactive states
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [highlightResults, setHighlightResults] = useState<boolean>(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Auto-recommend system size based on Monthly Bill as per user's strict rules:
  // - 0 - 1000: 1KW
  // - 1000 - 2500: 2KW
  // - 2500 - 4500: 3KW
  // - 4500 - 7000: 5KW
  // - 7000+: 10KW
  useEffect(() => {
    let recommended = 3;
    if (monthlyBill <= 1000) {
      recommended = 1;
    } else if (monthlyBill <= 2500) {
      recommended = 2;
    } else if (monthlyBill <= 4500) {
      recommended = 3;
    } else if (monthlyBill <= 7000) {
      recommended = 5;
    } else {
      recommended = 10;
    }

    if (systemKw !== recommended) {
      setSystemKw(recommended);
      setRoofArea(recommended * 100);
    }
  }, [monthlyBill]);

  // Triggers whenever inputs are adjusted
  const performCalculations = () => {
    let central = 0;
    if (systemKw === 1) central = 30000;
    else if (systemKw === 2) central = 60000;
    else if (systemKw >= 3) central = 78000;

    const upState = Math.min(30000, systemKw * 15000);
    const totalSubsidy = central + upState;
    setSubsidy(totalSubsidy);

    const generationUnits = systemKw * 120;
    setMonthlyUnitGen(generationUnits);

    const estCost = systemKw * 58000;
    setInstallationCost(estCost);

    const netCost = estCost - totalSubsidy;
    setCustomerFinalCost(Math.max(0, netCost));

    const generatedSavings = generationUnits * 7.5;
    const activeMonthlySaving = Math.round(Math.min(monthlyBill, generatedSavings));
    setMonthlySaving(activeMonthlySaving);

    // 25 Years lifetime savings with a realistic 3.0% annual inflation
    let cumulative = 0;
    let currentYearSaving = activeMonthlySaving * 12;
    for (let i = 0; i < 25; i++) {
      cumulative += currentYearSaving;
      currentYearSaving *= 1.03;
    }
    setLifetimeSaving(Math.round(cumulative));

    if (onCalculateComplete) {
      onCalculateComplete(systemKw, monthlyBill, systemKw * 100);
    }
  };

  useEffect(() => {
    performCalculations();
  }, [monthlyBill, state, systemKw]);

  const handleCalculate = () => {
    setIsCalculating(true);
    setHighlightResults(false);
    
    setTimeout(() => {
      performCalculations();
      setIsCalculating(false);
      setHighlightResults(true);
      
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      setTimeout(() => setHighlightResults(false), 2000);
    }, 1000);
  };

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#061A2E] text-slate-800 dark:text-slate-100 min-h-[85vh] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Full width premium Solar panel background with low opacity (6%) */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-[0.06] dark:opacity-[0.08] pointer-events-none z-0" 
      />

      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Page Title Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="bg-amber-100 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 text-amber-700 dark:text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
          <Sun className="h-4 w-4 text-amber-500 animate-spin" style={{ animationDuration: '10s' }} /> DIRECT SAVINGS CALCULATOR
        </span>
        <h2 className="font-display font-black text-3.5xl md:text-5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-tight">
          Evaluate Your Solar Subsidy Real-Time
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
          Adjust the physical parameters of your home rooftop, state grid, and electricity bills below to evaluate instant PM Surya Ghar direct transfer benefits.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left Side: Beautiful Solar Panel Image & Info Widget */}
        <div className="lg:col-span-5 relative rounded-3xl overflow-hidden group min-h-[350px] lg:min-h-[500px] flex flex-col justify-end p-8 border border-slate-200/60 dark:border-slate-800">
          
          {/* Real solar background image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800"
              alt="Rooftop Solar Plant Layout"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800";
              }}
            />
            {/* Elegant Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
          </div>

          {/* Floating graphic overlay and text */}
          <div className="relative z-10 space-y-4 text-left">
            <div className="bg-slate-950/85 border border-slate-800 p-4 rounded-2xl backdrop-blur-md">
              <span className="text-[10px] font-mono text-[#FFD21F] uppercase tracking-wider font-bold block mb-1">State Empanelled Standard</span>
              <h3 className="font-display font-black text-white text-base">ALMM-Compliant Monocrystalline Modules</h3>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Only Made-in-India active solar cells qualify for the central ₹78,000 CFA. We construct systems using premium Tier-1 cells with robust glass packaging.
              </p>
            </div>

            <div className="flex gap-4 text-xs font-mono">
              <div className="bg-slate-950/90 border border-slate-800 px-3.5 py-2 rounded-xl text-center flex-1">
                <span className="block text-slate-400 text-[9px] uppercase font-bold">Panel Area</span>
                <span className="text-white font-extrabold text-sm">{roofArea} Sq Ft</span>
              </div>
              <div className="bg-slate-950/90 border border-slate-800 px-3.5 py-2 rounded-xl text-center flex-1">
                <span className="block text-slate-400 text-[9px] uppercase font-bold">System Load</span>
                <span className="text-emerald-400 font-extrabold text-sm">{systemKw} kW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Glass-morphic Calculator Card */}
        <div 
          ref={resultsRef}
          className={`lg:col-span-7 bg-white/75 dark:bg-[#061A2E]/70 backdrop-blur-xl border-2 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(253,184,19,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between text-left ${
            highlightResults 
              ? 'border-amber-500 ring-4 ring-amber-400/30' 
              : 'border-white/40 dark:border-slate-800/60'
          }`}
        >
          {isCalculating ? (
            <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 my-auto">
              <Loader2 className="h-12 w-12 animate-spin text-[#FFD21F]" />
              <p className="text-slate-700 dark:text-slate-300 font-display font-bold text-base animate-pulse">Running advanced solar dimensioning algorithms...</p>
              <p className="text-slate-400 dark:text-slate-500 text-xs font-mono">Calibrating ALMM monocrystalline efficiency vs UP net metering tariffs</p>
            </div>
          ) : (
            <>
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/50">
                  <div className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-[#FFD21F] animate-pulse" />
                    <h3 className="font-display font-bold text-slate-800 dark:text-white text-lg">Solar Dimensioning Parameters</h3>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-mono font-bold">Step 1 of 2</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Monthly Bill Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      Monthly Electric Bill (INR)
                    </label>
                    <div className="flex items-center gap-2 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-sm p-3 rounded-xl border border-slate-200/50 dark:border-slate-800/80">
                      <span className="text-orange-600 dark:text-amber-400 font-bold font-mono">₹</span>
                      <input
                        type="number"
                        min="500"
                        max="50000"
                        value={monthlyBill}
                        onChange={(e) => setMonthlyBill(Math.max(1, Number(e.target.value)))}
                        className="w-full bg-transparent border-none text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block italic">Average residential power expenditure.</span>
                  </div>

                  {/* State Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      State Grid Authority
                    </label>
                    <select
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-slate-50/80 dark:bg-slate-950/80 text-slate-800 dark:text-slate-100 text-xs font-semibold p-3.5 rounded-xl border border-slate-200/50 dark:border-slate-800/80 focus:outline-none focus:border-orange-500 dark:focus:border-amber-400"
                    >
                      <option value="Uttar Pradesh">Uttar Pradesh (UPNEDA)</option>
                      <option value="Uttarakhand">Uttarakhand (Ureda)</option>
                      <option value="Haryana">Haryana (Hareda)</option>
                      <option value="Delhi">Delhi Grid (NDPL)</option>
                    </select>
                    <span className="text-[10px] text-orange-600 dark:text-amber-500 block font-semibold">Includes ₹30,000 extra UP Bonus.</span>
                  </div>

                  {/* System kW */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      Recommended Capacity (Auto-calculated)
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSystemKw((prev) => Math.max(1, prev - 1))}
                        className="px-4 py-2 bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200/50 dark:border-slate-800/80 text-slate-800 dark:text-white rounded-xl font-bold cursor-pointer hover:border-slate-300 dark:hover:border-slate-700"
                      >
                        -
                      </button>
                      <div className="flex-1 text-center bg-slate-50/80 dark:bg-slate-950/80 py-2 rounded-xl border border-slate-200/50 dark:border-slate-800/80 text-slate-800 dark:text-slate-200 font-mono font-bold text-sm">
                        {systemKw} kW
                      </div>
                      <button
                        onClick={() => setSystemKw((prev) => Math.min(10, prev + 1))}
                        className="px-4 py-2 bg-slate-50/80 dark:bg-slate-950/80 border border-slate-200/50 dark:border-slate-800/80 text-slate-800 dark:text-white rounded-xl font-bold cursor-pointer hover:border-slate-300 dark:hover:border-slate-700"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block italic">Calculated dynamically based on electric bill.</span>
                  </div>

                  {/* Roof Area Sq Ft */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-300 uppercase tracking-wider block">
                      Total Rooftop Area (Sq Ft)
                    </label>
                    <div className="flex items-center gap-2 bg-slate-50/80 dark:bg-slate-950/80 p-3 rounded-xl border border-slate-200/50 dark:border-slate-800/80">
                      <input
                        type="number"
                        min="100"
                        max="5000"
                        value={roofArea}
                        onChange={(e) => setRoofArea(Math.max(1, Number(e.target.value)))}
                        className="w-full bg-transparent border-none text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none"
                      />
                      <span className="text-slate-400 dark:text-slate-500 text-xs font-bold">Sq Ft</span>
                    </div>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 block italic">Approx 100 Sq Ft required per kW.</span>
                  </div>
                </div>

                {/* Calculate Trigger Button */}
                <button
                  type="button"
                  onClick={handleCalculate}
                  disabled={isCalculating}
                  className="w-full bg-slate-900 hover:bg-black dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer text-center flex items-center justify-center gap-2"
                >
                  {isCalculating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white dark:text-slate-900" />
                      Dimensioning System...
                    </>
                  ) : (
                    'Calculate Savings Now'
                  )}
                </button>
              </div>

              {/* Results Summary with Dynamic Output Numbers */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/50">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 font-mono">Calculated Benefit Stack</h4>
                  <span className="text-[10px] text-slate-400 font-mono font-bold">Step 2 of 2</span>
                </div>

                {/* Recommended system banner */}
                <div className="bg-amber-500/10 dark:bg-amber-500/5 border border-amber-500/20 p-3 rounded-2xl text-center mb-5">
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold block uppercase tracking-wider mb-0.5">Recommended Solar System</span>
                  <span className="font-display font-extrabold text-[#FF9800] text-sm">
                    "{systemKw}KW Rooftop Solar Recommended"
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Monthly Unit Generation */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Monthly Unit Generation</span>
                    <span className="text-base font-black text-slate-800 dark:text-slate-100 font-mono block">
                      <AnimatedCounter value={monthlyUnitGen} prefix="" suffix=" Units" />
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">Estimated generation</span>
                  </div>

                  {/* Installation Cost Estimate */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Installation Cost Estimate</span>
                    <span className="text-base font-black text-slate-800 dark:text-slate-100 font-mono block">
                      <AnimatedCounter value={installationCost} />
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">Market benchmark cost</span>
                  </div>

                  {/* Subsidy Amount */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Subsidy Amount</span>
                    <span className="text-base font-black text-green-600 dark:text-emerald-400 font-mono block">
                      <AnimatedCounter value={subsidy} />
                    </span>
                    <span className="text-[9px] text-green-600 dark:text-emerald-400 font-mono font-bold">Direct DBT Credit</span>
                  </div>

                  {/* Customer Final Cost After Subsidy */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Customer Final Cost After Subsidy</span>
                    <span className="text-base font-black text-orange-600 dark:text-amber-400 font-mono block">
                      <AnimatedCounter value={customerFinalCost} />
                    </span>
                    <span className="text-[9px] text-orange-600 dark:text-amber-400 font-mono">Net effective outlay</span>
                  </div>

                  {/* Monthly Saving */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">Monthly Saving</span>
                    <span className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono block">
                      <AnimatedCounter value={monthlySaving} suffix="/mo" />
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">Utility Bill reduction</span>
                  </div>

                  {/* 25 Year Saving */}
                  <div className="bg-slate-50/50 dark:bg-slate-950/50 p-4 rounded-xl border border-slate-200/40 dark:border-slate-800/60 hover:border-orange-500/30 dark:hover:border-amber-500/30 transition-all text-left">
                    <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-0.5">25 Year Saving</span>
                    <span className="text-base font-black text-slate-800 dark:text-white font-mono block">
                      <AnimatedCounter value={lifetimeSaving} />
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">Lifetime panel yield</span>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    onClick={onNavigateToBooking}
                    className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:shadow-lg hover:shadow-orange-500/20 text-white py-3.5 rounded-full font-black text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Apply for Free Physical Survey & Registration <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

      </div>

    </div>
  );
}
