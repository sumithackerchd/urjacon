import React from 'react';
import { motion } from 'motion/react';
import { ClipboardCheck, FileText, Landmark, ShieldCheck, Banknote, ArrowRight } from 'lucide-react';

interface TimelineStep {
  stepNum: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
  details: string[];
}

export default function HowSolarWorks() {
  const steps: TimelineStep[] = [
    {
      stepNum: '01',
      title: 'Free On-Site Survey',
      description: 'Book a free physical audit. Our authorized technician inspects your rooftop area, structural integrity, and shadows.',
      icon: ClipboardCheck,
      details: ['Rooftop shadow analysis', 'Load sanction verification', 'Structural health evaluation']
    },
    {
      stepNum: '02',
      title: 'Document Upload & National Portal Registry',
      description: 'Provide basic KYC and electricity billing data. We handle your official registration on the PM Surya Ghar Portal.',
      icon: FileText,
      details: ['KYC and Aadhaar Linkage', 'UP Electricity bill registration', 'Digital Portal docket filing']
    },
    {
      stepNum: '03',
      title: 'Regional DISCOM Feasibility Approval',
      description: 'Your state electricity utility (MVVNL, PVVNL, etc.) verifies technical feasibility and sanctions your load capacity.',
      icon: ShieldCheck,
      details: ['Transformer load capacity checks', 'Automated online feasibility clearance', 'Net metering feasibility approval']
    },
    {
      stepNum: '04',
      title: 'Precision Engineered Installation',
      description: 'Our certified engineers mount premium ALMM-approved panels, heavy wind-resistant structures, and micro-inverters.',
      icon: Landmark,
      details: ['Vibration-resistant structures', 'ALMM-approved Made-in-India modules', 'Double-insulated wiring architecture']
    },
    {
      stepNum: '05',
      title: 'Net-Meter Synchronization & Subsidy Disbursal',
      description: 'Net meter goes live! Watch your billing reverse. Combined subsidies (UP ₹30k state bonus + ₹78k central) land in your Aadhaar-linked bank account.',
      icon: Banknote,
      details: ['Net-meter commissioning by DISCOM', 'Official completion certificate filing', 'Direct Benefit Transfer (DBT) credit']
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border border-slate-850 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Absolute glow points */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
          OFFICIAL SCHEME TIMELINE
        </span>
        <h2 className="font-display font-black text-3xl md:text-4.5xl text-white mt-4 tracking-tight leading-none">
          How Solar Subsidies Work in <span className="bg-gradient-to-r from-[#FF9933] via-white to-[#138808] bg-clip-text text-transparent">Uttar Pradesh</span>
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed">
          From booking your initial survey to the final Direct Benefit Transfer (DBT) credit in your bank account, we manage the entire process transparently.
        </p>
      </div>

      {/* Timeline Steps */}
      <div className="relative max-w-4xl mx-auto">
        {/* Continuous center vertical dashed line on desktop */}
        <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-0.5 border-l-2 border-dashed border-slate-800 -translate-x-1/2" />

        <div className="space-y-12">
          {steps.map((step, idx) => {
            const isEven = idx % 2 === 0;
            const IconComponent = step.icon;

            return (
              <motion.div
                key={step.stepNum}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
                className={`flex flex-col md:flex-row items-stretch gap-6 md:gap-12 relative ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Step Content Card */}
                <div className="w-full md:w-1/2 flex">
                  <div className="bg-slate-950/60 border border-slate-850 rounded-2xl p-6 hover:border-amber-500/30 hover:shadow-xl hover:shadow-amber-500/2 transition-all flex flex-col justify-between w-full relative group">
                    <div className="absolute -top-3 -right-3 md:-right-4 w-9 h-9 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center text-slate-950 font-black text-sm shadow-md shadow-amber-500/20 font-mono">
                      {step.stepNum}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 bg-amber-500/10 rounded-xl text-amber-400 group-hover:scale-110 transition-transform">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-amber-300 transition-colors">
                          {step.title}
                        </h3>
                      </div>

                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                        {step.description}
                      </p>
                    </div>

                    <div className="border-t border-slate-900/80 pt-3 mt-4">
                      <div className="text-[10px] font-mono text-amber-500 uppercase tracking-wider mb-2 font-bold">Key Checks:</div>
                      <div className="grid grid-cols-1 gap-1.5 text-slate-300 text-xs pl-1">
                        {step.details.map((detail, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-1.5">
                            <span className="w-1 h-1 rounded-full bg-amber-500" />
                            <span>{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Center Node Bullet */}
                <div className="absolute left-6 md:left-1/2 w-6 h-6 rounded-full bg-slate-950 border-4 border-amber-500 shadow-md shadow-amber-500/20 -translate-x-1/2 flex items-center justify-center top-6 z-10">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                </div>

                {/* Empty block for layout alignment on desktop */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Trust Notice bottom badge */}
      <div className="mt-16 bg-slate-950/80 border border-slate-850 p-5 rounded-2xl max-w-2xl mx-auto flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 font-bold font-mono text-sm uppercase tracking-wider">
          FAST DBT
        </div>
        <div>
          <h4 className="font-semibold text-white text-sm">Direct Bank Transfer (DBT) Integration</h4>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            The national and state system is linked directly with Aadhaar DBT. This bypasses intermediaries, depositing benefits directly into your primary bank account within 15-30 days of standard meter commissioning.
          </p>
        </div>
      </div>
    </div>
  );
}
