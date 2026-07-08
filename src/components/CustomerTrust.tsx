import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, ArrowUpRight, CheckCircle } from 'lucide-react';

interface Testimonial {
  name: string;
  location: string;
  systemSize: string;
  discom: string;
  savings: string;
  avatar: string;
  text: string;
}

export default function CustomerTrust() {
  const testimonials: Testimonial[] = [
    {
      name: 'Dr. Vivek Chaturvedi',
      location: 'Gomti Nagar, Lucknow',
      systemSize: '3 kW System',
      discom: 'MVVNL',
      savings: '₹5,200 Saved / Mo',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'Extremely satisfied with the net metering process by Urja UP! My previous electric bill was ₹6,500; now, I pay barely ₹800/month. The ₹30,000 UP State subsidy and ₹78,000 Central CFA were credited straight to my bank in 20 days!'
    },
    {
      name: 'Sunita Sharma',
      location: 'Rajendra Nagar, Bareilly',
      systemSize: '2 kW System',
      discom: 'PVVNL',
      savings: '₹3,400 Saved / Mo',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'Going solar was the best decision for our household. The site survey was completely free and done in 24 hours. The structure withstands Bareilly storms easily, and our AC runs on clean solar energy all afternoon.'
    },
    {
      name: 'Sumit Giri',
      location: 'Mughalsarai, Chandauli',
      systemSize: '3 kW System (Bifacial)',
      discom: 'PuVVNL',
      savings: '₹5,800 Saved / Mo',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
      text: 'The solar tracking portal and the Installer Panel allowed me to see exactly when my feasibility and meter sync got approved. Absolute transparency! Saving near ₹70k yearly on energy units is mind blowing.'
    }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden text-slate-100">
      {/* Glow backgrounds */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
          <Quote className="h-3.5 w-3.5" /> CONSUMER CASE STUDIES
        </span>
        <h2 className="font-display font-black text-3xl md:text-4.5xl text-white mt-4 tracking-tight leading-none">
          Verified UP Solar Stories
        </h2>
        <p className="text-slate-400 text-sm md:text-base mt-4 leading-relaxed">
          See how residential rooftops are cutting down grid electricity dependence and unlocking high subsidies under UPNEDA guidelines.
        </p>
      </div>

      {/* Grid of testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((test, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-slate-950/60 p-6 rounded-2xl border border-slate-850 hover:border-amber-500/30 flex flex-col justify-between transition-all group relative overflow-hidden"
          >
            {/* Top decorative elements */}
            <div className="flex justify-between items-start mb-6">
              {/* Star icons */}
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, sIdx) => (
                  <Star key={sIdx} className="h-4 w-4 text-amber-400 fill-amber-400 animate-pulse" style={{ animationDelay: `${sIdx * 150}ms` }} />
                ))}
              </div>

              {/* Quotes decorator */}
              <Quote className="h-8 w-8 text-slate-800 flex-shrink-0" />
            </div>

            {/* Testimonial body text */}
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 italic">
              "{test.text}"
            </p>

            {/* Profile info & stats */}
            <div className="border-t border-slate-900/80 pt-4 mt-auto">
              {/* Saved Cash Badge */}
              <div className="flex justify-between items-center bg-green-950/30 border border-green-900/20 px-3 py-2 rounded-xl mb-4">
                <span className="text-[10px] font-mono font-semibold text-slate-400">Monthly Yield:</span>
                <span className="text-xs font-bold text-green-400 font-mono flex items-center gap-1">
                  {test.savings} <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-800"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120&h=120";
                  }}
                />
                <div>
                  <h4 className="font-display font-bold text-white text-sm">{test.name}</h4>
                  <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                    {test.location} | <span className="text-amber-400 font-bold">{test.systemSize}</span> ({test.discom})
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Aggregate trust badges */}
      <div className="mt-12 bg-slate-950/40 p-5 rounded-2xl border border-slate-850/80 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1">
          <h4 className="font-bold text-white text-base flex items-center justify-center md:justify-start gap-1.5">
            <CheckCircle className="h-5 w-5 text-green-400" />
            Highest Customer Satisfaction Rating
          </h4>
          <p className="text-slate-400 text-xs">
            Over 15,200 residential consumers across all 75 districts of Uttar Pradesh have locked in direct DBT benefits.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <div className="bg-slate-900/80 px-4 py-2.5 rounded-xl border border-slate-850 text-center">
            <span className="text-xl font-mono font-black text-white">4.9 / 5</span>
            <span className="block text-[9px] font-mono text-slate-500 uppercase mt-0.5">Google Rating</span>
          </div>
          <div className="bg-slate-900/80 px-4 py-2.5 rounded-xl border border-slate-850 text-center">
            <span className="text-xl font-mono font-black text-white">99.4%</span>
            <span className="block text-[9px] font-mono text-slate-500 uppercase mt-0.5">Net Meter Approval Rate</span>
          </div>
        </div>
      </div>
    </div>
  );
}
