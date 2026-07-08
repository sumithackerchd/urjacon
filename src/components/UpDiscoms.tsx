import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DISCOMS } from '../data/solarData';
import { Building2, PhoneCall, ExternalLink, ShieldCheck, MapPin, Search } from 'lucide-react';

export default function UpDiscoms() {
  const [selectedDiscom, setSelectedDiscom] = useState<string | null>(null);

  const activeStats: Record<string, { connections: string, dbtReleased: string, targetKw: string }> = {
    PVVNL: { connections: '4,520+', dbtReleased: '₹38.2 Cr', targetKw: '45,000 kW' },
    MVVNL: { connections: '3,840+', dbtReleased: '₹31.5 Cr', targetKw: '38,000 kW' },
    PuVVNL: { connections: '3,100+', dbtReleased: '₹24.8 Cr', targetKw: '30,000 kW' },
    DVVNL: { connections: '2,680+', dbtReleased: '₹20.4 Cr', targetKw: '25,000 kW' },
    KESCO: { connections: '1,060+', dbtReleased: '₹9.6 Cr', targetKw: '12,000 kW' }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Background glow lines */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
          <Building2 className="h-4 w-4" /> STATE REGIONAL DISCOMS
        </span>
        <h2 className="font-display font-black text-3xl md:text-4.5xl text-white mt-4 tracking-tight leading-none">
          Click Your Electricity Utility (DISCOM)
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed">
          Select your local power supply utility to view active solar integration statistics, regional net-metering status, and direct helpline support desks.
        </p>
      </div>

      {/* Grid of DISCOMS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {Object.values(DISCOMS).map((discom, idx) => {
          const stats = activeStats[discom.code];
          const isSelected = selectedDiscom === discom.code;

          return (
            <motion.div
              key={discom.code}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setSelectedDiscom(isSelected ? null : discom.code)}
              className={`bg-slate-950/60 p-6 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden ${
                isSelected
                  ? 'border-amber-500 ring-2 ring-amber-500/20 shadow-2xl shadow-amber-500/15'
                  : 'border-slate-850 hover:border-slate-700 hover:shadow-xl hover:shadow-amber-500/2'
              }`}
            >
              {/* Animated selection check indicator */}
              {isSelected && (
                <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[9px] font-black uppercase tracking-widest font-mono px-3.5 py-1 rounded-bl-xl flex items-center gap-1 shadow-md shadow-amber-500/20 animate-fade-in">
                  <ShieldCheck className="h-3 w-3" /> Selected
                </div>
              )}

              <div>
                <span className="bg-amber-500/15 border border-amber-500/20 text-amber-400 font-mono font-black text-xs px-3 py-1 rounded-lg">
                  {discom.code}
                </span>

                <h3 className="font-display font-black text-white text-base mt-6 leading-tight group-hover:text-amber-300">
                  {discom.fullName}
                </h3>

                <p className="text-xs text-slate-500 font-mono mt-2 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-600" /> HQ: <span className="text-slate-300 font-bold">{discom.headquarters}</span>
                </p>
              </div>

              {/* Collapsed view micro details */}
              <div className="mt-8 pt-4 border-t border-slate-900/80 space-y-3">
                <div className="flex justify-between items-center text-[10px] sm:text-xs">
                  <span className="text-slate-500">Live Solars:</span>
                  <span className="text-amber-400 font-mono font-bold">{stats?.connections}</span>
                </div>
                <div className="flex justify-between items-center text-[10px] sm:text-xs">
                  <span className="text-slate-500">DBT Released:</span>
                  <span className="text-green-400 font-mono font-bold">{stats?.dbtReleased}</span>
                </div>
              </div>

              {/* Expand notice card indicator */}
              <div className="text-[10px] font-mono text-center text-slate-600 mt-4 group-hover:text-slate-400">
                {isSelected ? 'Click to collapse stats' : 'Click to inspect directory'}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Expanded Interactive Detail Section */}
      <AnimatePresence>
        {selectedDiscom && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden mt-10"
          >
            <div className="bg-slate-950 border border-amber-500/20 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 relative shadow-inner">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

              {/* Left Column */}
              <div className="md:col-span-5 space-y-4">
                <div>
                  <span className="text-[9px] font-mono text-amber-500 uppercase font-black tracking-widest block">Active Regional Hub Info</span>
                  <h3 className="font-display font-black text-white text-xl mt-1">
                    {DISCOMS[selectedDiscom].fullName} ({selectedDiscom})
                  </h3>
                  <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
                    This electricity utility is synchronized with UPNEDA State Portal direct subsidy channel and is authorized to execute single-window bi-directional solar net-metering dispatch.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <PhoneCall className="h-4 w-4 text-amber-500" />
                    <span className="text-slate-300 font-mono">Dedicated Helpline: </span>
                    <span className="text-white font-bold font-mono">{DISCOMS[selectedDiscom].helpline}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm">
                    <Building2 className="h-4 w-4 text-blue-400" />
                    <span className="text-slate-300">Regional HQ: </span>
                    <span className="text-white font-bold">{DISCOMS[selectedDiscom].headquarters}, Uttar Pradesh</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={DISCOMS[selectedDiscom].website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 hover:border-amber-500/30 text-xs font-bold font-mono tracking-wider text-amber-400 hover:text-amber-300 px-4 py-2.5 rounded-xl transition-all shadow-md"
                  >
                    Visit Official Portal <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Right Column (Expanded Stats Dashboard) */}
              <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 text-center">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Target Net Metering</span>
                  <span className="text-xl font-extrabold text-white font-mono">{activeStats[selectedDiscom]?.targetKw}</span>
                  <div className="text-[10px] text-slate-500 mt-1 font-medium">Cap. scheduled this cycle</div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 text-center">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Total Subsidies Paid</span>
                  <span className="text-xl font-extrabold text-green-400 font-mono">{activeStats[selectedDiscom]?.dbtReleased}</span>
                  <div className="text-[10px] text-green-500/80 mt-1 font-medium">Disbursed directly via DBT</div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-850 text-center">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-1">Authorized Audited Homes</span>
                  <span className="text-xl font-extrabold text-amber-500 font-mono">{activeStats[selectedDiscom]?.connections}</span>
                  <div className="text-[10px] text-amber-500 mt-1 font-medium">Households synchronized</div>
                </div>

                {/* Consumer notice card */}
                <div className="sm:col-span-3 bg-slate-900/50 p-3.5 rounded-xl border border-slate-850/80 text-[11px] text-slate-400 leading-relaxed">
                  📢 <strong>Net Metering Notice for {selectedDiscom} Consumers:</strong> Metering requests must always be submitted via our empanelled portal. Always keep your latest printed consumer bill and bank account passbook handy for UPNEDA inspector audits.
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
