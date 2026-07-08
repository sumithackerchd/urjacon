import React, { useState } from 'react';
import { Sun, Moon, CloudRain, Zap, Home, Shield, RefreshCw, Landmark, ArrowRight, Play, Pause } from 'lucide-react';

type TimeOfDay = 'sunny' | 'peak_afternoon' | 'evening' | 'rainy';

export default function InteractiveVisualizer() {
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('sunny');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // States description
  const scenarioData = {
    sunny: {
      solarGen: 3.2,
      homeConsumption: 1.2,
      gridExchange: +2.0, // export
      gridText: 'Exporting Excess to DISCOM Grid',
      meterStatus: 'Reversing Meter (Saving Money!)',
      panelLabel: 'Full Solar Generation',
      homeLabel: 'Normal Appliances running',
      accentColor: 'text-amber-400',
      bgColor: 'bg-amber-500/10 border-amber-500/20'
    },
    peak_afternoon: {
      solarGen: 3.5,
      homeConsumption: 3.0,
      gridExchange: +0.5, // export
      gridText: 'Slight Export to Grid',
      meterStatus: 'Running fully on Free Solar Energy',
      panelLabel: 'Maximum Panel Output',
      homeLabel: 'AC & Heavy loads running',
      accentColor: 'text-amber-500',
      bgColor: 'bg-amber-600/10 border-amber-600/20'
    },
    evening: {
      solarGen: 0.0,
      homeConsumption: 1.5,
      gridExchange: -1.5, // import
      gridText: 'Importing Power from UP DISCOM Grid',
      meterStatus: 'Normal Metering (Night-time)',
      panelLabel: 'No Solar Output (Sun Set)',
      homeLabel: 'Lights, TVs, and Fridge running',
      accentColor: 'text-indigo-400',
      bgColor: 'bg-indigo-500/10 border-indigo-500/20'
    },
    rainy: {
      solarGen: 0.4,
      homeConsumption: 1.2,
      gridExchange: -0.8, // import
      gridText: 'Importing deficit from Grid',
      meterStatus: 'Hybrid Power (Solar + Grid)',
      panelLabel: 'Low Solar Generation (Overcast)',
      homeLabel: 'Normal Appliances running',
      accentColor: 'text-slate-400',
      bgColor: 'bg-slate-500/10 border-slate-500/20'
    }
  };

  const active = scenarioData[timeOfDay];

  // Help animate particles
  const particleDirectionClass = () => {
    if (active.gridExchange > 0) return 'animate-ping duration-1000'; // exporting
    if (active.gridExchange < 0) return 'animate-pulse duration-1000'; // importing
    return '';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center md:text-left mb-8">
        <span className="bg-blue-400/10 border border-blue-400/20 text-blue-400 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
          <RefreshCw className="h-3.5 w-3.5 animate-spin-slow" /> Interactive Flow Simulator
        </span>
        <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 tracking-tight">
          How Net-Metering Works in Uttar Pradesh
        </h2>
        <p className="text-slate-400 text-sm mt-1 max-w-3xl">
          Watch power flow between your solar panels, your home appliances, and the UP State grid. When you produce more than you consume, your electricity meter runs backwards!
        </p>
      </div>

      {/* Controller Buttons */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center md:justify-start">
        <button
          onClick={() => setTimeOfDay('sunny')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
            timeOfDay === 'sunny'
              ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-850 hover:bg-slate-800 text-slate-300'
          }`}
        >
          <Sun className="h-4 w-4" /> Sunny Morning
        </button>
        <button
          onClick={() => setTimeOfDay('peak_afternoon')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
            timeOfDay === 'peak_afternoon'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/20'
              : 'bg-slate-850 hover:bg-slate-800 text-slate-300'
          }`}
        >
          <Sun className="h-4 w-4 text-yellow-300" /> Peak Afternoon (AC Load)
        </button>
        <button
          onClick={() => setTimeOfDay('evening')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
            timeOfDay === 'evening'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
              : 'bg-slate-850 hover:bg-slate-800 text-slate-300'
          }`}
        >
          <Moon className="h-4 w-4" /> Night / Sunset
        </button>
        <button
          onClick={() => setTimeOfDay('rainy')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
            timeOfDay === 'rainy'
              ? 'bg-slate-600 text-white shadow-lg shadow-slate-600/20'
              : 'bg-slate-850 hover:bg-slate-800 text-slate-300'
          }`}
        >
          <CloudRain className="h-4 w-4" /> Overcast / Rainy Day
        </button>
      </div>

      {/* Visual Canvas Diagram */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80 items-center">
        
        {/* Node 1: Solar Panels (Generation) */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-center relative flex flex-col items-center justify-between min-h-[170px] hover:border-slate-700 transition-colors">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 mb-2 text-amber-400">
            {timeOfDay === 'evening' ? (
              <Moon className="h-8 w-8 text-indigo-400" />
            ) : timeOfDay === 'rainy' ? (
              <CloudRain className="h-8 w-8 text-slate-400 animate-pulse" />
            ) : (
              <Sun className="h-8 w-8 text-amber-400 animate-spin-slow" />
            )}
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Source</span>
            <h4 className="font-display font-semibold text-white text-base">Rooftop Solar Panels</h4>
            <span className="text-xs text-slate-400 block mt-0.5">{active.panelLabel}</span>
          </div>
          <div className="mt-3 bg-slate-950 px-3 py-1 rounded-full border border-slate-850 font-mono font-bold text-sm text-green-400">
            +{active.solarGen} kW
          </div>

          {/* Flow Indicator Dot to Center */}
          {active.solarGen > 0 && isPlaying && (
            <div className="absolute top-1/2 -right-3 w-3 h-3 bg-green-400 rounded-full animate-bounce hidden lg:block" />
          )}
        </div>

        {/* Node 2: Home Distribution Box (Inverter & Net Meter) */}
        <div className="bg-slate-900/90 border-2 border-slate-750 p-5 rounded-2xl text-center flex flex-col items-center justify-between min-h-[190px] relative shadow-lg shadow-slate-950/50">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 mb-2 text-blue-400">
            <Home className="h-8 w-8 text-blue-400" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">Your Home Hub</span>
            <h4 className="font-display font-semibold text-white text-base">Inverter & Appliances</h4>
            <span className="text-xs text-slate-300 block mt-0.5 font-medium">{active.homeLabel}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 w-full">
            <div className="bg-slate-950 p-1.5 rounded-lg border border-slate-850">
              <span className="text-[9px] text-slate-500 block uppercase font-mono">Consuming</span>
              <span className="text-xs font-mono font-bold text-red-400">-{active.homeConsumption} kW</span>
            </div>
            <div className="bg-slate-950 p-1.5 rounded-lg border border-slate-850">
              <span className="text-[9px] text-slate-500 block uppercase font-mono">Net Flow</span>
              <span className={`text-xs font-mono font-bold ${active.gridExchange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {active.gridExchange >= 0 ? '+' : ''}{active.gridExchange} kW
              </span>
            </div>
          </div>
        </div>

        {/* Node 3: UP DISCOM Power Grid */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl text-center relative flex flex-col items-center justify-between min-h-[170px] hover:border-slate-700 transition-colors">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 mb-2 text-sky-400">
            <Landmark className="h-8 w-8 text-sky-400" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">UP State Grid</span>
            <h4 className="font-display font-semibold text-white text-base">DISCOM Net Grid</h4>
            <span className="text-xs text-slate-400 block mt-0.5">{active.gridText}</span>
          </div>
          <div className={`mt-3 px-3 py-1 rounded-full border font-mono font-bold text-sm ${
            active.gridExchange >= 0 ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}>
            {active.gridExchange >= 0 ? 'Exporting: +' : 'Importing: -'}{Math.abs(active.gridExchange)} kW
          </div>

          {/* Flow Indicator Dot to Center */}
          {isPlaying && (
            <div className="absolute top-1/2 -left-3 w-3 h-3 bg-sky-400 rounded-full animate-ping hidden lg:block" />
          )}
        </div>

      </div>

      {/* Real-time Meter Status Alert */}
      <div className={`mt-6 p-4 rounded-xl border transition-all ${active.bgColor} flex flex-col sm:flex-row justify-between items-center gap-3`}>
        <div className="flex items-center gap-3 text-center sm:text-left">
          <div className="p-2 bg-slate-950 rounded-lg">
            <Zap className={`h-5 w-5 ${active.accentColor}`} />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider font-mono text-slate-400">Active Meter Status</span>
            <h4 className="font-display font-bold text-white text-base">{active.meterStatus}</h4>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span>Simulation Active</span>
          <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
        </div>
      </div>
    </div>
  );
}
