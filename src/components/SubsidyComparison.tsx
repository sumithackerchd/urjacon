import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Zap, Building2, Landmark, CheckCircle, ArrowRight, HelpCircle } from 'lucide-react';

export default function SubsidyComparison() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-slate-100"
    >
      {/* Decorative Tricolor Accent Line on top of the card */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
        <div className="h-full w-1/3 bg-amber-600" />
        <div className="h-full w-1/3 bg-white" />
        <div className="h-full w-1/3 bg-green-700" />
      </div>

      {/* Visual background glow */}
      <div className="absolute -top-12 -left-12 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -right-12 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center md:text-left mb-8 relative z-10">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Landmark className="h-3.5 w-3.5 text-amber-500" /> Official Scheme Integration Matrix
        </span>
        <h2 className="font-display font-extrabold text-2xl md:text-3.5xl text-white mt-4 tracking-tight leading-none">
          PM Surya Ghar Central CFA &amp; UP State Subsidy Stack
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-2 max-w-4xl leading-relaxed">
          Uttar Pradesh executes one of India’s most robust solar empowerment policies under the state nodal agency <span className="text-amber-300 font-semibold">UPNEDA</span>. Unlike standard states where supplementary state aid is minimal, UP guarantees an additional <span className="text-amber-300 font-semibold">₹30,000 direct bank transfer</span>. Explore how central and state benefits stack together:
        </p>
      </div>

      {/* Two Columns: Central vs State */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 relative z-10">
        
        {/* Column 1: Central Scheme (PM Surya Ghar) */}
        <motion.div 
          whileHover={{ y: -4, borderColor: 'rgba(59, 130, 246, 0.3)' }}
          className="bg-slate-950/60 border border-slate-800/80 p-6 md:p-8 rounded-2xl flex flex-col justify-between transition-all"
        >
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                Part I: National Subsidy
              </span>
              <span className="bg-slate-900 text-slate-400 text-xs px-2.5 py-1 rounded-full font-medium border border-slate-800">
                Govt. of India (CFA)
              </span>
            </div>
            
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/10 rounded-xl text-blue-400">
                <Landmark className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-white">Central Government Support</h3>
                <p className="text-xs text-slate-500">PM Surya Ghar: Muft Bijli Yojana</p>
              </div>
            </div>

            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Standardized nationwide assistance directly disbursed into the customer's linked Aadhaar bank account within 30 days of Net Meter commissioning.
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-900">
                <span className="text-sm text-slate-400">1 kW System CFA</span>
                <span className="font-mono text-slate-200 font-semibold">₹30,000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-900">
                <span className="text-sm text-slate-400">2 kW System CFA</span>
                <span className="font-mono text-slate-200 font-semibold">₹60,000</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-900">
                <span className="text-sm text-slate-400">3 kW to 10 kW System CFA</span>
                <span className="font-mono text-blue-400 font-bold">₹78,000 Max</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-900 flex items-center gap-2 text-xs text-slate-500">
            <HelpCircle className="h-4 w-4" /> Disbursed by Ministry of New &amp; Renewable Energy (MNRE)
          </div>
        </motion.div>

        {/* Column 2: UP State Scheme (UPNEDA Bonus) */}
        <motion.div 
          whileHover={{ y: -4, borderColor: 'rgba(245, 158, 11, 0.4)' }}
          className="bg-amber-500/5 border-2 border-amber-500/20 p-6 md:p-8 rounded-2xl flex flex-col justify-between relative transition-all"
        >
          <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 text-[10px] font-extrabold uppercase px-3.5 py-1 rounded-full tracking-wider shadow-lg shadow-amber-500/20">
            UP Double Incentive
          </div>

          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                Part II: Uttar Pradesh Bonus
              </span>
              <span className="bg-amber-500/20 text-amber-300 text-xs px-2.5 py-1 rounded-full font-bold border border-amber-500/30">
                Nodal Agency: UPNEDA
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-500/10 rounded-xl text-amber-500">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-display font-bold text-white">UP State Solar Policy</h3>
                <p className="text-xs text-amber-400">Direct Nodal Benefit</p>
              </div>
            </div>

            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              An additional state-level direct benefit of <span className="text-amber-300 font-semibold">₹15,000 per kW</span>, up to a maximum of <span className="text-amber-400 font-bold">₹30,000</span>, designed to minimize setup costs for UP families.
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-amber-500/10">
                <span className="text-sm text-slate-300">State Subsidy Rate</span>
                <span className="font-mono text-amber-300 font-semibold">₹15,000 / kW</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-amber-500/10">
                <span className="text-sm text-slate-300">Maximum State Allowance</span>
                <span className="font-mono text-green-400 font-bold text-lg">₹30,000 Max</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-300 font-medium">Combined Stack (3kW System)</span>
                <span className="font-mono text-green-400 font-extrabold text-lg">₹1,08,000 <span className="text-xs text-slate-400 font-normal">(78k + 30k)</span></span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-amber-500/10 flex items-center gap-2 text-xs text-amber-300">
            <ShieldCheck className="h-4 w-4 text-amber-500 flex-shrink-0 animate-pulse" /> Verified under UP State Solar Energy Policy 2026. Active in all districts.
          </div>
        </motion.div>

      </div>

      {/* Summary Stack Banner */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-8 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left relative z-10"
      >
        <div>
          <span className="text-xs text-amber-400 font-mono uppercase font-bold tracking-wider block">Official Integration Impact</span>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
            By installing a rooftop solar plant in Uttar Pradesh, you receive a maximum of <span className="text-green-400 font-bold">₹1,08,000 combined subsidy</span>. All applications are routed dynamically through UPNEDA for rapid net-metering dispatch.
          </p>
        </div>
        <div className="bg-green-500/10 border border-green-500/20 text-green-400 font-mono font-bold px-5 py-2.5 rounded-xl text-center flex-shrink-0 shadow-inner">
          <span className="text-[10px] uppercase block text-slate-500 font-semibold tracking-wider">UP State Direct Advantage</span>
          <span className="text-xl">+ ₹30,000 Cash Credit</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

