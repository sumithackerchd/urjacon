import React from 'react';
import { DISCOMS } from '../data/solarData';
import { BookOpen, Map, Download, CheckCircle2, PhoneCall, Building2, HelpCircle } from 'lucide-react';

export default function KnowledgeBase() {
  const steps = [
    {
      num: '01',
      title: 'Register on National Portal',
      desc: 'Download the Sandes app or visit the PM-Surya Ghar national portal. Register using your mobile, select Uttar Pradesh state, and enter your DISCOM consumer number.'
    },
    {
      num: '02',
      title: 'Technical Feasibility',
      desc: 'Submit your solar application. Your regional DISCOM (such as PVVNL, MVVNL, etc.) will check your grid transformer capacity and issue a Feasibility Approval online.'
    },
    {
      num: '03',
      title: 'Installation by Registered Vendor',
      desc: 'Select an authorized UPNEDA registered installer (like Urja UP) to erect the panels. Ensure ALMM-compliant made-in-India modules are utilized to secure subsidies.'
    },
    {
      num: '04',
      title: 'Net Metering & Integration',
      desc: 'After installation, submit a work completion report. DISCOM engineers will inspect your site, mount a bi-directional Net Meter, and activate solar grid connection.'
    },
    {
      num: '05',
      title: 'Subsidy Release',
      desc: 'Upload a cancelled cheque and net meter certificate. Central CFA (up to ₹78,000) and UP State subsidy (up to ₹30,000) will be directly deposited in your bank within 30 days.'
    }
  ];

  return (
    <div className="space-y-12 text-slate-100">
      
      {/* Installation guide section */}
      <div id="process" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center md:text-left mb-8">
          <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> Easy Steps to Go Solar
          </span>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 tracking-tight">
            How to Claim Your Solar Subsidies in UP
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            We hold your hand through the entire workflow. Here is how your solar rooftop installation is registered and subsidized.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {steps.map((step) => (
            <div key={step.num} className="bg-slate-950/40 border border-slate-800 p-5 rounded-2xl relative hover:border-slate-700 transition-colors flex flex-col justify-between">
              <div>
                <span className="font-display font-extrabold text-3xl text-amber-500/20 block mb-3 font-mono">
                  {step.num}
                </span>
                <h4 className="font-display font-bold text-white text-sm mb-1.5 leading-tight">
                  {step.title}
                </h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>
              
              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-1 text-[10px] text-amber-500/80 font-mono font-medium">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber-500" /> Authorized Phase
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DISCOM utilities Directory */}
      <div id="discoms" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center md:text-left mb-8">
          <span className="bg-blue-400/10 border border-blue-400/20 text-blue-400 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5" /> UP DISCOM Support Desk
          </span>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 tracking-tight">
            Select Your Electric Supply Company
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Uttar Pradesh electricity is divided into regional state power distribution utilities. Subsidies are credited in coordination with your respective company.
          </p>
        </div>

        {/* DISCOM Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {Object.values(DISCOMS).map((discom) => (
            <div key={discom.code} className="bg-slate-950/60 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <span className="bg-amber-500/10 text-amber-400 border border-amber-500/10 font-mono font-bold text-xs px-2.5 py-0.5 rounded-full">
                  {discom.code}
                </span>
                <h3 className="font-display font-bold text-white text-sm mt-3 leading-tight">
                  {discom.fullName}
                </h3>
                <div className="text-[11px] text-slate-500 mt-2">
                  Headquarters: <span className="text-slate-300 font-semibold">{discom.headquarters}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 space-y-2">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <PhoneCall className="h-3 w-3 text-amber-500 flex-shrink-0" />
                  <span className="font-mono text-[10px] break-all select-all">{discom.helpline}</span>
                </div>
                <a
                  href={discom.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 font-medium transition-colors"
                >
                  Visit Portal <Download className="h-3 w-3 rotate-270" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
