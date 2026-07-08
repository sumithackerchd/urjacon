import React from 'react';
import { motion } from 'motion/react';
import { Sun, Landmark, ArrowUpRight, Award, Zap, BadgePercent, CheckCircle } from 'lucide-react';

export default function SubsidyStackPage() {
  const cards = [
    {
      title: 'PM Surya Ghar Central Subsidy (CFA)',
      description: 'The primary central government subsidy designed to cover a massive portion of solar installation costs up to 3 kW capacity.',
      value: '₹78,000 Max',
      details: [
        '₹30,000 credited for 1 kW systems',
        '₹60,000 credited for 2 kW systems',
        '₹78,000 maximum cap for all systems ≥ 3 kW'
      ],
      icon: Award,
      color: 'from-amber-500 to-[#FFD21F]',
      badge: 'National Portal Direct'
    },
    {
      title: 'UP Government State Bonus Incentive',
      description: 'An exclusive top-up state subsidy provided directly by Uttar Pradesh (UPNEDA) to double your financial benefits.',
      value: '₹30,000 Max',
      details: [
        '₹15,000 subsidy per kW capacity',
        'Capped at a maximum bonus of ₹30,000 for 2 kW or larger',
        'Disbursed direct to primary Aadhaar connected bank account'
      ],
      icon: Zap,
      color: 'from-[#FF9800] to-orange-400',
      badge: 'UPNEDA Exclusive'
    },
    {
      title: 'Net Metering Revenue Reversal Benefit',
      description: 'Your electric meter reverses whenever your panels generate more power than you use. Excess goes back to state DISCOMs.',
      value: '1:1 Reversal Ratio',
      details: [
        'Bi-directional smart meters synchronize with MVVNL/PVVNL/KESCO etc.',
        'Offsets high peak tariff slab rates (up to ₹7.50 per unit saved)',
        'Accrues unit credits on monthly DISCOM utility bills'
      ],
      icon: Sun,
      color: 'from-emerald-500 to-[#00C853]',
      badge: 'Integrated Grid'
    },
    {
      title: 'Low-Interest Nationalized Loan Facility',
      description: 'Affordable, hassle-free solar financing options through top national banks without requiring complex collateral documents.',
      value: 'Starting at 7% p.a.',
      details: [
        'Supported by SBI, PNB, and Bank of Baroda direct schemes',
        'Tenure periods ranging from 3 to 10 years maximum',
        'Minimal paperwork with Aadhaar-linked verification'
      ],
      icon: Landmark,
      color: 'from-blue-500 to-indigo-400',
      badge: 'Low Cost Finance'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#061A2E] text-slate-800 dark:text-slate-100 min-h-[85vh] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background radial spotlight circles */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header and Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-100 dark:bg-[#00C853]/10 border border-amber-200 dark:border-[#00C853]/20 text-amber-700 dark:text-[#00C853] text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
          <BadgePercent className="h-4 w-4" /> GUARANTEED BENEFITS STACK
        </span>
        <h2 className="font-display font-black text-3.5xl md:text-5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-none">
          How Your Solar Subsidies Pile Up
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
          Uttar Pradesh solar policy stacks central subsidies directly on top of regional state bonuses, giving you the fastest payback period in India.
        </p>
      </div>

      {/* Grid of four professional cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {cards.map((card, idx) => {
          const IconComponent = card.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white dark:bg-[#061A2E]/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/80 hover:border-amber-400/30 dark:hover:border-amber-500/30 rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all group relative overflow-hidden shadow-md hover:shadow-xl hover:shadow-amber-500/5 dark:hover:shadow-amber-400/5 hover:-translate-y-1 text-left"
            >
              
              {/* Highlight background radial reflect inside card */}
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-slate-100/30 dark:bg-slate-900/40 rounded-full blur-2xl pointer-events-none" />

              <div>
                {/* Header Row inside card */}
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${card.color} text-slate-950 font-bold shadow-lg`}>
                    <IconComponent className="h-6 w-6 stroke-[2]" />
                  </div>
                  <span className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-slate-500 dark:text-slate-400 text-[10px] font-mono px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-display font-black text-slate-950 dark:text-white text-lg sm:text-xl leading-tight group-hover:text-amber-500 dark:group-hover:text-amber-300 transition-colors">
                  {card.title}
                </h3>
                
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mt-3 mb-6">
                  {card.description}
                </p>

                {/* Subsidies checklists */}
                <div className="border-t border-slate-100 dark:border-slate-850 pt-4 space-y-2.5">
                  <span className="text-[10px] font-mono text-orange-600 dark:text-[#FF9800] uppercase tracking-widest font-black block">Key Directives:</span>
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 pl-1">
                    {card.details.map((detail, dIdx) => (
                      <div key={dIdx} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-emerald-500 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Costing values at bottom of card */}
              <div className="border-t border-slate-100 dark:border-slate-850 pt-6 mt-8 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Incentive Yield</span>
                  <span className="text-2xl font-mono font-black text-slate-900 dark:text-white">{card.value}</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 flex items-center justify-center text-slate-400 group-hover:text-orange-500 dark:group-hover:text-amber-400 group-hover:border-orange-500/20 dark:group-hover:border-amber-400/30 transition-all duration-300">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Aggregate legal notice */}
      <div className="mt-16 bg-white dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-850/80 max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-center sm:text-left shadow-sm">
        <span className="text-orange-600 dark:text-[#FF9800] font-black uppercase tracking-wider block font-mono">Note:</span>
        <p>
          Subsidies are calculated according to the PM Surya Ghar Muft Bijli Yojana standard templates. State bonuses apply solely to domestic domestic connections serviced in Uttar Pradesh. Commercial and industrial panels undergo separate open-access grid feasibility checks under state net energy policies.
        </p>
      </div>

    </div>
  );
}
