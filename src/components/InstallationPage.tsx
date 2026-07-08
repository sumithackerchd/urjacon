import React from 'react';
import { motion } from 'motion/react';
import { Calendar, ClipboardCheck, LayoutGrid, Hammer, Eye, Zap, Banknote, ShieldCheck } from 'lucide-react';

export default function InstallationPage() {
  const steps = [
    {
      title: 'Online Booking & Consultation',
      description: 'Fill our simple inquiry form or call our UPNEDA helpline. An authorized solar consultant initiates your file registration and schedules a free survey.',
      time: 'Day 01',
      icon: Calendar,
      status: 'Immediate',
      color: 'from-amber-500 to-[#FDB813]',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=500' // consultation
    },
    {
      title: 'Free On-site Physical Survey',
      description: 'Our certified engineers visit your site to run a 3D structural analysis. They inspect your roof structural capacity, shadow profiles, and electricity sanctioned load.',
      time: 'Day 02',
      icon: ClipboardCheck,
      status: 'Within 24 Hours',
      color: 'from-amber-400 to-amber-300',
      image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&q=80&w=500' // engineer with helmet
    },
    {
      title: '3D Design & Feasibility Approval',
      description: 'Our engineering desk drafts custom CAD layout drafts optimized to bypass obstacles. Simultaneously, we file online feasibility clearance with your regional DISCOM (MVVNL, PVVNL, etc.).',
      time: 'Day 03 - 05',
      icon: LayoutGrid,
      status: 'Online Sanction',
      color: 'from-[#FF9800] to-orange-400',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=500' // solar mounting structures design
    },
    {
      title: 'Professional Panel Installation',
      description: 'Our certified civil and electrical crews mount heavy wind-resistant, hot-dip galvanized structural stands, mount the ALMM-empanelled monocrystalline panels, and connect the inverter.',
      time: 'Day 06 - 08',
      icon: Hammer,
      status: '2-Day Turnaround',
      color: 'from-[#00C853] to-emerald-400',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=500' // rooftop panel installation
    },
    {
      title: 'DISCOM Feasibility Inspection',
      description: 'Electricity utility engineers perform physical audits of the installed system, verifying earthing resistance, surge protection circuits, and overall grid synchronization safety.',
      time: 'Day 09 - 12',
      icon: Eye,
      status: 'State Standards Met',
      color: 'from-blue-500 to-cyan-400',
      image: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&q=80&w=500' // engineer inspection
    },
    {
      title: 'Bi-directional Net Meter Connection',
      description: 'The standard electricity meter is replaced with a smart bi-directional utility meter, syncing your active solar feed with the state distribution network. Watch your billing reverse!',
      time: 'Day 13 - 15',
      icon: Zap,
      status: 'Active Grid Synergy',
      color: 'from-purple-500 to-indigo-400',
      image: 'https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=500' // smart meter connection / inverter
    },
    {
      title: 'Direct Benefit Transfer (DBT) Subsidy Credit',
      description: 'We compile the final completion paperwork and file it on the PM Surya Ghar national docket. Direct subsidies are transferred straight to your Aadhaar-linked bank account.',
      time: 'Day 15 - 30',
      icon: Banknote,
      status: 'Guaranteed Payout',
      color: 'from-[#00C853] to-green-300',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=500' // happy family with solar home
    }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#061A2E] text-slate-800 dark:text-slate-100 min-h-[85vh] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Solar Grid Overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-[0.04] dark:opacity-[0.06] pointer-events-none z-0" />

      {/* Absolute ambient lights */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header text */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="bg-amber-100 dark:bg-amber-400/10 border border-amber-200 dark:border-amber-400/20 text-amber-700 dark:text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
          <ShieldCheck className="h-4 w-4" /> GUARANTEED PROCESS PROTOCOL
        </span>
        <h2 className="font-display font-black text-3.5xl md:text-5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-none">
          Professional 7-Step Implementation
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
          From your initial online booking to the final DBT credit arriving in your bank account, we manage the entire process transparently with zero effort from you.
        </p>
      </div>

      {/* Vertical Timeline container */}
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Continuous center vertical dashed line on desktop, offset left on mobile */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 border-l-2 border-dashed border-slate-300 dark:border-slate-800 -translate-x-1/2" />

        {/* Animated fluid vertical energy line */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 z-0 overflow-hidden rounded-full bg-slate-200/50 dark:bg-slate-800/50">
          <motion.div 
            className="w-full bg-gradient-to-b from-[#FDB813] via-[#FF9800] to-amber-300 origin-top"
            initial={{ height: "0%" }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2.5, ease: "easeInOut" }}
          />
        </div>

        <div className="space-y-12 text-left">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            const IconComponent = step.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 90 }}
                className={`flex flex-col md:flex-row items-stretch gap-6 md:gap-12 relative ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline content Card */}
                <div className="w-full md:w-1/2 flex">
                  <div className="bg-white dark:bg-[#061A2E]/80 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/80 hover:border-amber-400/30 dark:hover:border-amber-500/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between w-full group relative shadow-md hover:shadow-xl hover:shadow-amber-500/5 dark:hover:shadow-amber-400/5">
                    
                    {/* Floating Step Badge count */}
                    <div className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/90 dark:bg-slate-950/90 border border-slate-200/60 dark:border-slate-800/80 rounded-xl flex items-center justify-center text-slate-800 dark:text-amber-400 font-mono font-black text-xs shadow-md">
                      0{idx + 1}
                    </div>

                    {/* Step Milestone Image */}
                    <div className="h-48 overflow-hidden relative">
                      <img 
                        src={step.image} 
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 flex items-center gap-2">
                        <div className={`p-2 rounded-xl bg-gradient-to-br ${step.color} text-slate-950 font-bold shadow-md`}>
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <span className="text-white font-display font-black text-sm drop-shadow-md">
                          {step.title}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] text-orange-600 dark:text-amber-500 font-mono font-bold tracking-wider uppercase block mb-2">
                          Estimated Timeline: {step.time}
                        </span>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold">
                          {step.description}
                        </p>
                      </div>

                      <div className="border-t border-slate-100 dark:border-slate-850 pt-3 mt-4 flex items-center justify-between">
                        <span className="text-[9px] font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider font-bold">Inspection Protocol</span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 font-mono">{step.status}</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Center Node Bullet point with light pulse */}
                <div className="absolute left-6 md:left-1/2 w-6 h-6 rounded-full bg-white dark:bg-slate-950 border-4 border-amber-500 shadow-md shadow-amber-500/30 -translate-x-1/2 flex items-center justify-center top-6 z-10">
                  <span className="absolute inset-0 rounded-full border border-amber-400 animate-ping opacity-75" />
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                </div>

                {/* Empty block for layout alignment on desktop */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
