import React, { useState, useEffect, useRef } from 'react';
import { calculateSolar, PANEL_SPECS } from '../data/solarData';
import { PanelType, CalculatorOutputs } from '../types';
import { IndianRupee, Sun, Sparkles, Building, Info, HelpCircle, ArrowRight, Zap, CheckCircle2, Loader2 } from 'lucide-react';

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

interface SolarCalculatorProps {
  onCalculateComplete: (capacity: number, monthlyBill: number, roofArea: number) => void;
}

export default function SolarCalculator({ onCalculateComplete }: SolarCalculatorProps) {
  // Inputs
  const [monthlyBill, setMonthlyBill] = useState<number>(3500);
  const [sanctionedLoad, setSanctionedLoad] = useState<number>(3);
  const [roofArea, setRoofArea] = useState<number>(400);
  const [panelType, setPanelType] = useState<PanelType>('mono_perc');

  // Outputs
  const [results, setResults] = useState<CalculatorOutputs | null>(null);
  const [activeTab, setActiveTab] = useState<'financial' | 'technical' | 'environmental'>('financial');
  
  // Loading & Highlight states
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [highlightResults, setHighlightResults] = useState<boolean>(false);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  // Recalculate whenever inputs change initial
  useEffect(() => {
    const outputs = calculateSolar(monthlyBill, sanctionedLoad, roofArea, panelType);
    setResults(outputs);
  }, []);

  const handleCalculate = () => {
    setIsCalculating(true);
    setHighlightResults(false);
    
    setTimeout(() => {
      const outputs = calculateSolar(monthlyBill, sanctionedLoad, roofArea, panelType);
      setResults(outputs);
      setIsCalculating(false);
      setHighlightResults(true);
      
      // Scroll to results cleanly
      if (resultsRef.current) {
        resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      // Turn off highlight after 2 seconds
      setTimeout(() => setHighlightResults(false), 2000);
    }, 1000);
  };

  if (!results) return null;

  const handleApply = () => {
    onCalculateComplete(results.recommendedCapacityKw, monthlyBill, roofArea);
    // Scroll to booking form
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Light glow effects */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center md:text-left mb-8">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3 py-1.5 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5" /> PM Surya Ghar Calculator - UP State
        </span>
        <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 tracking-tight">
          Find Your Solar System & Subsidies
        </h2>
        <p className="text-slate-400 text-sm mt-1 max-w-2xl">
          Enter your current electricity stats to calculate custom solar recommendations, Central CFA, and UP State subsidies.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input sliders & options */}
        <div className="lg:col-span-5 space-y-6 bg-slate-900/50 p-5 rounded-2xl border border-slate-800">
          <h3 className="font-display font-semibold text-lg text-amber-400 flex items-center gap-2 pb-3 border-b border-slate-800">
            <Zap className="h-5 w-5 text-amber-400" /> Enter Electricity Details
          </h3>

          {/* Monthly Bill Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <label htmlFor="monthly-bill-range" className="text-slate-300 font-medium flex items-center gap-1.5">
                Monthly Bill (INR)
                <span className="group relative cursor-help text-slate-500">
                  <Info className="h-3.5 w-3.5" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-slate-300 text-xs p-2 rounded shadow-xl hidden group-hover:block z-10 font-sans">
                    Average monthly expenditure on residential grid electricity.
                  </span>
                </span>
              </label>
              <span className="font-mono text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                ₹{monthlyBill.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              id="monthly-bill-range"
              type="range"
              min="500"
              max="25000"
              step="100"
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>₹500</span>
              <span>₹12.5k</span>
              <span>₹25k+</span>
            </div>
          </div>

          {/* Sanctioned Load Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <label htmlFor="sanctioned-load-range" className="text-slate-300 font-medium flex items-center gap-1.5">
                Sanctioned/Connected Load
                <span className="group relative cursor-help text-slate-500">
                  <Info className="h-3.5 w-3.5" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-slate-300 text-xs p-2 rounded shadow-xl hidden group-hover:block z-10 font-sans">
                    Your meter capacity in kW as printed on your UP electricity bill.
                  </span>
                </span>
              </label>
              <span className="font-mono text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                {sanctionedLoad} kW
              </span>
            </div>
            <input
              id="sanctioned-load-range"
              type="range"
              min="1"
              max="10"
              step="1"
              value={sanctionedLoad}
              onChange={(e) => setSanctionedLoad(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>1 kW</span>
              <span>5 kW</span>
              <span>10 kW</span>
            </div>
          </div>

          {/* Roof Area Input */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm">
              <label htmlFor="roof-area-range" className="text-slate-300 font-medium flex items-center gap-1.5">
                Available Roof Area
                <span className="group relative cursor-help text-slate-500">
                  <Info className="h-3.5 w-3.5" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-slate-950 text-slate-300 text-xs p-2 rounded shadow-xl hidden group-hover:block z-10 font-sans">
                    Unobstructed shade-free roof area. 1kW needs approx. 90-100 sq ft.
                  </span>
                </span>
              </label>
              <span className="font-mono text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
                {roofArea} Sq Ft
              </span>
            </div>
            <input
              id="roof-area-range"
              type="range"
              min="50"
              max="1500"
              step="10"
              value={roofArea}
              onChange={(e) => setRoofArea(Number(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
            <div className="flex justify-between text-xs text-slate-500 font-mono">
              <span>50 Sq Ft</span>
              <span>750 Sq Ft</span>
              <span>1500 Sq Ft</span>
            </div>
          </div>

          {/* Panel Technology Selection */}
          <div className="space-y-2">
            <label htmlFor="panel-tech-select" className="text-sm font-medium text-slate-300 block">
              Panel Tech Selection
            </label>
            <select
              id="panel-tech-select"
              value={panelType}
              onChange={(e) => setPanelType(e.target.value as PanelType)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              {Object.entries(PANEL_SPECS).map(([key, spec]) => (
                <option key={key} value={key}>
                  {spec.label} (Efficiency: {spec.efficiency})
                </option>
              ))}
            </select>
            <div className="text-[11px] text-slate-500 mt-1 space-y-1 pl-1">
              <div>• Warranty: <span className="text-slate-400">{PANEL_SPECS[panelType].warranty}</span></div>
              <div>• Est. Rate in UP: <span className="text-slate-400">₹{PANEL_SPECS[panelType].costPerKw.toLocaleString('en-IN')}/kW</span></div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCalculate}
            disabled={isCalculating}
            className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-700 text-slate-950 font-black py-4 rounded-xl text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md active:scale-95 flex items-center justify-center gap-2"
          >
            {isCalculating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-slate-950" />
                Calculating...
              </>
            ) : (
              'Calculate Savings Now'
            )}
          </button>
        </div>

        {/* Right: Results Display */}
        <div 
          ref={resultsRef}
          className={`lg:col-span-7 flex flex-col h-full justify-between space-y-6 transition-all duration-500 ${
            highlightResults ? 'ring-4 ring-amber-400 ring-offset-4 ring-offset-slate-900 rounded-2xl scale-[1.01]' : ''
          }`}
        >
          {isCalculating ? (
            <div className="bg-slate-950/40 p-12 rounded-3xl border border-slate-800 flex-grow min-h-[400px] flex flex-col items-center justify-center space-y-4">
              <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
              <p className="text-slate-300 font-display font-semibold text-base animate-pulse">Running direct energy calculation model...</p>
              <p className="text-slate-500 text-xs font-mono">Simulating PM Surya Ghar subsidy matrix for Uttar Pradesh...</p>
            </div>
          ) : (
            <>
              {/* Recommended System Banner */}
              <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/20 to-amber-500/10 border border-amber-500/30 p-4 rounded-2xl text-center">
                <span className="text-xs text-amber-400 font-bold block uppercase tracking-wider mb-1">Recommended Solar System</span>
                <span className="font-display font-extrabold text-lg sm:text-xl text-white">
                  "{results.recommendedCapacityKw}KW Rooftop Solar Recommended"
                </span>
              </div>

              {/* Output Cards Row */}
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl text-center flex flex-col justify-between">
                  <span className="text-xs text-slate-400 block mb-1">Recommended Size</span>
                  <span className="font-display font-bold text-lg md:text-2xl text-amber-400 flex items-center justify-center gap-0.5">
                    <AnimatedCounter value={results.recommendedCapacityKw} prefix="" suffix=" kW" />
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">Direct bill recommendation</span>
                </div>
                
                <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl text-center flex flex-col justify-between">
                  <span className="text-xs text-slate-400 block mb-1">Total Solar Panels</span>
                  <span className="font-display font-bold text-lg md:text-2xl text-amber-400 flex items-center justify-center gap-0.5">
                    <AnimatedCounter value={results.panelsCount} prefix="" suffix=" Nos" />
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">{results.panelWattage}W panels</span>
                </div>

                <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl text-center flex flex-col justify-between">
                  <span className="text-xs text-slate-400 block mb-1">Roof Area Needed</span>
                  <span className="font-display font-bold text-lg md:text-2xl text-amber-400 flex items-center justify-center gap-0.5">
                    <AnimatedCounter value={results.requiredAreaSqFt} prefix="" suffix=" SqFt" />
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">Shadow free area</span>
                </div>
              </div>

              {/* Tab Selection */}
              <div className="border-b border-slate-800 flex space-x-4">
                <button
                  onClick={() => setActiveTab('financial')}
                  className={`pb-2.5 text-sm font-semibold transition-all relative ${
                    activeTab === 'financial' ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Financial & Subsidy Receipt
                  {activeTab === 'financial' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />}
                </button>
                <button
                  onClick={() => setActiveTab('technical')}
                  className={`pb-2.5 text-sm font-semibold transition-all relative ${
                    activeTab === 'technical' ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Technical Generation
                  {activeTab === 'technical' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />}
                </button>
                <button
                  onClick={() => setActiveTab('environmental')}
                  className={`pb-2.5 text-sm font-semibold transition-all relative ${
                    activeTab === 'environmental' ? 'text-amber-400' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Carbon Impact
                  {activeTab === 'environmental' && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />}
                </button>
              </div>

              {/* Tab Contents */}
              <div className="bg-slate-950/40 p-5 rounded-2xl border border-slate-800 flex-grow min-h-[220px] flex flex-col justify-between">
                {activeTab === 'financial' && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-slate-400">
                        <span>Installation Cost Estimate (Market)</span>
                        <span className="text-slate-200 font-mono">
                          ₹<AnimatedCounter value={results.totalCostMin} prefix="" /> - ₹<AnimatedCounter value={results.totalCostMax} prefix="" />
                        </span>
                      </div>

                      <div className="flex justify-between text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          Central Subsidy (Govt of India CFA)
                          <HelpCircle className="h-3 w-3 text-slate-500 cursor-help" title="CFA is direct bank transfer under PM Surya Ghar Muft Bijli Yojana" />
                        </span>
                        <span className="text-green-400 font-mono font-semibold">
                          - ₹<AnimatedCounter value={results.centralSubsidy} prefix="" />
                        </span>
                      </div>

                      {/* Highlight UP State Subsidy */}
                      <div className="flex justify-between items-center bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl">
                        <span className="text-sm text-amber-300 font-medium flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-amber-500" /> 
                          UP State Subsidy Benefit
                        </span>
                        <span className="text-amber-400 font-mono font-bold text-base">
                          - ₹<AnimatedCounter value={results.stateSubsidy} prefix="" />
                        </span>
                      </div>

                      <div className="border-t border-dashed border-slate-800 my-2 pt-2 flex justify-between text-sm font-semibold text-slate-200">
                        <span>Total Subsidy Amount</span>
                        <span className="text-green-400 font-mono">
                          ₹<AnimatedCounter value={results.totalSubsidy} prefix="" />
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 flex justify-between items-center">
                      <div>
                        <span className="text-xs text-slate-400 block font-medium">CUSTOMER FINAL COST AFTER SUBSIDY</span>
                        <span className="text-[10px] text-slate-500 leading-none">Net Effective Outlay</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xl md:text-2xl font-display font-extrabold text-white font-mono">
                          ₹<AnimatedCounter value={results.netCostMin} prefix="" /> - ₹<AnimatedCounter value={results.netCostMax} prefix="" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'technical' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/50">
                        <span className="text-xs text-slate-400 block">Daily Generation</span>
                        <span className="text-lg font-bold text-white font-mono">{results.dailyGenerationKwh.toFixed(1)} kWh (Units)</span>
                      </div>
                      <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/50">
                        <span className="text-xs text-slate-400 block">Monthly Unit Generation</span>
                        <span className="text-lg font-bold text-white font-mono">
                          <AnimatedCounter value={results.monthlyGenerationKwh} prefix="" suffix=" Units/month" />
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-sm text-slate-400">
                      <div className="flex justify-between">
                        <span>Monthly Saving</span>
                        <span className="text-green-400 font-semibold font-mono">
                          ₹<AnimatedCounter value={results.monthlySavingsRs} prefix="" />/Month
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Payback Period (ROI)</span>
                        <span className="text-amber-400 font-bold bg-amber-400/10 px-2 py-0.2 rounded font-sans">~{results.paybackYears} Years</span>
                      </div>
                      <div className="flex justify-between">
                        <span>25 Year Saving</span>
                        <span className="text-slate-100 font-semibold font-mono">
                          ₹<AnimatedCounter value={results.lifetimeSavings25Yrs} prefix="" />
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'environmental' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center">
                      <span className="text-xs text-emerald-400 font-bold block uppercase tracking-wider mb-1">Your Green Footprint</span>
                      <p className="text-sm text-slate-300">By going solar, you actively support India's clean energy transformation.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850 text-center">
                        <span className="text-xs text-slate-400 block mb-1">CO2 Mitigated Annually</span>
                        <span className="text-xl font-extrabold text-emerald-400 font-mono">{results.co2SavedTons} Tons</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Coal energy offset</span>
                      </div>
                      <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-850 text-center">
                        <span className="text-xs text-slate-400 block mb-1">Equivalent Trees Planted</span>
                        <span className="text-xl font-extrabold text-emerald-400 font-mono">
                          <AnimatedCounter value={results.treesPlantedEquivalent} prefix="" suffix=" Trees" />
                        </span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">Carbon absorption capacity</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sticky call to action */}
                <div className="pt-4 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-3">
                  <div className="text-center md:text-left">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono block">UP State Subsidized</span>
                    <span className="text-sm font-semibold text-slate-200">
                      Total Subsidy: <span className="text-amber-400">₹<AnimatedCounter value={results.totalSubsidy} prefix="" /></span>
                    </span>
                  </div>
                  <button
                    onClick={handleApply}
                    className="w-full md:w-auto bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 px-5 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-1.5"
                  >
                    Apply for {results.recommendedCapacityKw} kW Plant <ArrowRight className="h-4 w-4" />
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
