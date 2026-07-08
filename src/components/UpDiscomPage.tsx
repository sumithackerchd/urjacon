import React from 'react';
import { motion } from 'motion/react';
import { Building2, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

interface UpDiscomPageProps {
  onApplyClick: () => void;
}

export default function UpDiscomPage({ onApplyClick }: UpDiscomPageProps) {
  const discoms = [
    {
      code: 'PVVNL',
      name: 'Paschimanchal Vidyut Vitran Nigam Limited',
      hq: 'Meerut, Uttar Pradesh',
      helpline: '1800-180-3002 / 1912',
      website: 'https://pvvnl.org',
      badge: 'West Zone',
      color: 'border-amber-500/30 text-amber-400',
      areas: 'Meerut, Ghaziabad, Noida, Greater Noida, Bulandshahr, Saharanpur, Muzaffarnagar, Moradabad, Bijnor, JP Nagar, Rampur, Bareilly, Pilibhit, Shahjahanpur, Budaun.'
    },
    {
      code: 'MVVNL',
      name: 'Madhyanchal Vidyut Vitran Nigam Limited',
      hq: 'Lucknow, Uttar Pradesh',
      helpline: '1800-180-1912 / 1912',
      website: 'https://mvvnl.in',
      badge: 'Central Zone',
      color: 'border-orange-500/30 text-orange-400',
      areas: 'Lucknow, Ayodhya, Hardoi, Sitapur, Barabanki, Lakhimpur Kheri, Raebareli, Unnao, Sultanpur, Amethi, Gonda, Bahraich, Balarampur, Shravasti.'
    },
    {
      code: 'PuVVNL',
      name: 'Purvanchal Vidyut Vitran Nigam Limited',
      hq: 'Varanasi, Uttar Pradesh',
      helpline: '1800-180-5025 / 1912',
      website: 'https://puvvnl.up.nic.in',
      badge: 'East Zone',
      color: 'border-emerald-500/30 text-emerald-400',
      areas: 'Varanasi, Gorakhpur, Prayagraj, Azamgarh, Jaunpur, Ghazipur, Chandauli, Mirzapur, Sonbhadra, Basti, Deoria, Kushinagar, Ballia, Mau, Sant Kabir Nagar.'
    },
    {
      code: 'DVVNL',
      name: 'Dakshinanchal Vidyut Vitran Nigam Limited',
      hq: 'Agra, Uttar Pradesh',
      helpline: '1800-180-3023 / 1912',
      website: 'https://dvvnl.org',
      badge: 'South / Bundelkhand',
      color: 'border-blue-500/30 text-blue-400',
      areas: 'Agra, Aligarh, Mathura, Jhansi, Banda, Chitrakoot, Mainpuri, Firozabad, Etah, Kasganj, Hathras, Jalaun, Hamirpur, Mahoba, Lalitpur.'
    },
    {
      code: 'KESCO',
      name: 'Kanpur Electricity Supply Company',
      hq: 'Kanpur, Uttar Pradesh',
      helpline: '1800-180-1912 / 1912',
      badge: 'Kanpur Metro',
      website: 'https://kesco.co.in',
      color: 'border-purple-500/30 text-purple-400',
      areas: 'Kanpur Nagar administrative metro urban boundaries, commercial, industrial zones, and immediate outer domestic sectors.'
    }
  ];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#061A2E] text-slate-800 dark:text-slate-100 min-h-[85vh] py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      
      {/* Background radial reflections */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header and description */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="bg-amber-100 dark:bg-[#00C853]/10 border border-amber-200 dark:border-[#00C853]/20 text-amber-750 dark:text-[#00C853] text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5 animate-pulse">
          <Building2 className="h-4 w-4" /> STATE UTILITY INTEGRATION
        </span>
        <h2 className="font-display font-black text-3.5xl md:text-5xl text-slate-900 dark:text-white mt-4 tracking-tight leading-none">
          Uttar Pradesh DISCOM Integration
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
          We are directly synchronized with all 5 official State electricity distribution companies of Uttar Pradesh to ensure single-window feasibility clearance and meter setups.
        </p>
      </div>

      {/* Grid of the 5 DISCOM cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 text-left">
        {discoms.map((discom, idx) => {
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white dark:bg-[#061A2E]/85 backdrop-blur-md border border-slate-200/60 dark:border-slate-800/80 hover:border-amber-400/30 dark:hover:border-amber-400/30 rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all group relative overflow-hidden shadow-md hover:shadow-xl hover:shadow-amber-500/5 dark:hover:shadow-amber-400/5 hover:-translate-y-1"
            >
              
              <div>
                {/* Header row with logo style badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    {/* Logo styled block */}
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 flex flex-col items-center justify-center text-center shadow-inner group-hover:border-amber-500/40 dark:group-hover:border-amber-400/40 transition-colors">
                      <span className="text-orange-600 dark:text-amber-400 font-mono font-black text-base tracking-tighter block leading-none">
                        {discom.code}
                      </span>
                      <span className="text-[7px] text-slate-400 dark:text-slate-500 font-mono tracking-widest font-bold uppercase mt-1 leading-none">
                        Govt UP
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display font-black text-slate-900 dark:text-white text-base leading-tight">
                        {discom.code}
                      </h3>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 block mt-0.5">
                        {discom.name}
                      </span>
                    </div>
                  </div>

                  <span className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 text-slate-600 dark:text-slate-400 text-[10px] font-mono px-3 py-1 rounded-full font-semibold uppercase tracking-wider">
                    {discom.badge}
                  </span>
                </div>

                {/* Info lists */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-850">
                  <div className="flex items-start gap-2.5 text-xs">
                    <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-slate-700 dark:text-slate-300 font-bold block">Administrative Area Served</span>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mt-1 font-semibold">
                        {discom.areas}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <Phone className="h-4 w-4 text-orange-500 dark:text-amber-400 flex-shrink-0" />
                    <span className="font-semibold">Helpline: <strong className="text-slate-900 dark:text-white font-mono">{discom.helpline}</strong></span>
                  </div>
                </div>
              </div>

              {/* Apply / Action buttons at bottom */}
              <div className="border-t border-slate-100 dark:border-slate-850 pt-6 mt-8 flex items-center justify-between gap-4">
                <a
                  href={discom.website}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-semibold"
                >
                  Official Portal <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  onClick={onApplyClick}
                  className="bg-amber-500 hover:bg-amber-600 hover:shadow-lg text-slate-950 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                >
                  Apply Now
                </button>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Portal certification notice */}
      <div className="mt-16 bg-white dark:bg-slate-950/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-850/80 max-w-3xl mx-auto flex flex-col sm:flex-row gap-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed text-center sm:text-left shadow-sm">
        <span className="text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-wider block font-mono">Status:</span>
        <p>
          All five regional power corporations (DISCOMs) are natively plugged into our central registration platform. Submitting a single request automatically routes your physical engineering documents to the specific district office to bypass regional paperwork bottlenecks.
        </p>
      </div>

    </div>
  );
}
