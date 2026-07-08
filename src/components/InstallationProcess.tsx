import React from 'react';
import { motion } from 'motion/react';
import { MapPin, DraftingCompass, Hammer, Milestone, Award, CheckCircle2 } from 'lucide-react';

interface ProcessCard {
  icon: React.ComponentType<any>;
  title: string;
  description: string;
  highlight: string;
}

export default function InstallationProcess() {
  const cards: ProcessCard[] = [
    {
      icon: MapPin,
      title: 'Site Visit & Structural Audit',
      description: 'Authorized engineering inspection of physical roof size, shadow obstacles, concrete weight tolerances, and cable routing distances.',
      highlight: 'Within 24 Hours'
    },
    {
      icon: DraftingCompass,
      title: '3D Solar Design & CAD Engineering',
      description: 'Drafting of optimized 3D panel layouts to bypass shadow interference, custom electrical layout planning, and structural calculation sheets.',
      highlight: '100% Custom Fit'
    },
    {
      icon: Hammer,
      title: 'Civil & Panel Construction',
      description: 'Assembling hot-dip galvanized wind-resistant structures, mounting high efficiency monocrystalline modules, and dual-layer ACDB/DCDB protection installation.',
      highlight: '2-Day Turnaround'
    },
    {
      icon: Milestone,
      title: 'Net-Meter Dispatch & DISCOM Sync',
      description: 'Installing state-of-the-art bi-directional smart meter. Coordinated with regional engineers (MVVNL, PVVNL, KESCO, etc.) to sync with local sub-stations.',
      highlight: 'Full Grid Synergy'
    },
    {
      icon: Award,
      title: 'Direct Subsidy Release Clearance',
      description: 'Final performance testing, compiling UPNEDA file, and releasing Central CFA + UP state bonus directly into the customer’s Aadhaar-linked account.',
      highlight: 'Up to ₹1,08,000 Saved'
    }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Absolute ambient lights */}
      <div className="absolute -bottom-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-10 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Title block */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
          ENGINEERING STANDARDS
        </span>
        <h2 className="font-display font-black text-3xl md:text-4.5xl text-white mt-4 tracking-tight leading-none">
          Our Premium Installation Protocol
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed">
          Urja UP ensures structural safety, electrical surge protection, and peak power output through highly optimized, state-certified engineering.
        </p>
      </div>

      {/* Grid of Steps */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {cards.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-950/60 hover:bg-slate-950 border border-slate-850 hover:border-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/5 p-6 rounded-2xl flex flex-col justify-between transition-all group relative overflow-hidden"
            >
              {/* Step counter subtle ribbon */}
              <div className="absolute top-0 right-0 bg-slate-900/60 border-l border-b border-slate-800 text-[10px] text-slate-500 font-mono px-3 py-1 rounded-bl-xl font-bold">
                0{idx + 1}
              </div>

              <div>
                <div className="p-3 bg-amber-500/10 rounded-xl text-amber-500 w-fit mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="h-6 w-6" />
                </div>

                <h3 className="font-display font-bold text-white text-base leading-tight mb-3 group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {card.description}
                </p>
              </div>

              <div className="border-t border-slate-900/80 pt-4 flex items-center justify-between mt-auto">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-semibold">Standard</span>
                <span className="text-xs font-bold text-green-400 font-mono">{card.highlight}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quality checklist marquee or bar */}
      <div className="mt-12 p-4 bg-slate-950/40 rounded-xl border border-slate-850 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-xs text-slate-400 font-medium">
        <span className="text-white font-mono uppercase text-[10px] tracking-wider text-amber-500 font-bold flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4" /> GUARANTEED QUALITY STANDARDS:
        </span>
        <span className="flex items-center gap-1">✔ Tier-1 ALMM Panels Only</span>
        <span className="flex items-center gap-1">✔ Hot-dip Galvanized Structures</span>
        <span className="flex items-center gap-1">✔ IP67 Waterproof Junction boxes</span>
        <span className="flex items-center gap-1">✔ 25-Year Official Performance Warranty</span>
      </div>
    </div>
  );
}
