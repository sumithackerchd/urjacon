import React, { useState } from 'react';
import { Sparkles, Sun, ShieldCheck, Zap, Layers, Award, BadgeAlert } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductsPageProps {
  onBookSurveyClick: () => void;
  selectedCategory?: string;
}

export default function ProductsPage({ onBookSurveyClick, selectedCategory = 'all' }: ProductsPageProps) {
  const [filter, setFilter] = useState<string>(selectedCategory);

  const productData = [
    {
      id: 'on-grid',
      name: "On Grid Solar System",
      cat: "grid",
      desc: "Connect your solar panels directly to the state grid lines. Zero storage required. Power is directly offset from the monthly utility ledger.",
      price: "₹45,000 / kW (approx. net cost)",
      warranty: "25 Year Performance",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=500",
      features: ["Natively qualifies for government subsidy", "Automatic net metering synchronization", "Monocrystalline high-yield cells"]
    },
    {
      id: 'off-grid',
      name: "Off Grid Solar System",
      cat: "grid",
      desc: "100% remote standalone system. Fitted with top-tier Lithium-Ferro-Phosphate (LFP) battery banks for uninterrupted clean power.",
      price: "₹72,000 / kW (approx. with battery)",
      warranty: "10 Year Battery + 25 Year Panel",
      image: "https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=500",
      features: ["Full battery backup during heavy power cuts", "Heavy surge inverter capability", "No grid connection required"]
    },
    {
      id: 'hybrid',
      name: "Hybrid Solar System",
      cat: "grid",
      desc: "The pinnacle of modern solar engineering. Combine smart net metering credits with emergency active battery power buffers.",
      price: "₹85,000 / kW (approx. system rate)",
      warranty: "25 Year Panel Warranty",
      image: "https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=500",
      features: ["Continuous power even if grid goes down", "Remote solar data tracking", "Intelligent priority routing"]
    },
    {
      id: 'rooftop',
      name: "Rooftop Solar Stands",
      cat: "structures",
      desc: "Rust-resistant hot-dip structural galvanized mounting frames designed specifically for elevated wind vectors.",
      price: "₹12,000 / kW equivalent",
      warranty: "10 Year Structure",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=500",
      features: ["Hot-Dip Galvanized structures", "Wind load structural certification up to 150 km/h", "Elevated custom configurations"]
    },
    {
      id: 'inverter',
      name: "Solar String Inverters",
      cat: "components",
      desc: "High conversion efficiency string inverters with integrated Wi-Fi cards for complete real-time tracking via your mobile.",
      price: "₹18,000 onwards",
      warranty: "10 Year Manufacturer",
      image: "https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=500",
      features: ["Double MPPT algorithm optimization", "Passive silent heat sinks", "Certified water/dust proofing"]
    },
    {
      id: 'panel',
      name: "Monocrystalline Solar Panels",
      cat: "components",
      desc: "A-Grade ALMM empanelled bifacial and mono-PERC solar panels engineered to deliver high yields even on dusty days.",
      price: "₹24,000 onwards",
      warranty: "25 Year Linear Output",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=500",
      features: ["Highest efficiency cell technology (22.5%+)", "Minimal temperature degradation coefficients", "Highly impact-resistant tempered glass"]
    }
  ];

  const filteredProducts = filter === 'all' 
    ? productData 
    : productData.filter(p => p.cat === filter || p.id === filter);

  return (
    <div className="bg-white text-gray-900 font-sans py-16 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="max-w-3xl mb-12">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            Hardware Catalog
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            Certified Solar Products
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            All our solar modules, structure assemblies, and inverter devices comply strictly with UPNEDA empanelment checklists.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-gray-100 pb-6">
          {['all', 'grid', 'components', 'structures'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                filter === tab
                  ? 'bg-[#FDB813] text-gray-950 font-black shadow-sm'
                  : 'bg-gray-50 text-gray-500 hover:text-[#FF9800] hover:bg-[#FFF8E1]'
              }`}
            >
              {tab === 'all' ? 'All Products' : tab === 'grid' ? 'Grid Systems' : tab === 'components' ? 'Electrical Components' : 'Mounting Structures'}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod, index) => (
            <motion.div 
              key={prod.id} 
              layout
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0px 20px 40px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="border border-gray-100 rounded-3xl bg-white shadow-sm transition-all flex flex-col justify-between text-left group cursor-pointer overflow-hidden"
            >
              <div>
                <div className="h-[250px] w-full overflow-hidden relative bg-gray-50 border-b border-gray-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover rounded-t-3xl transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="bg-[#FFF8E1] text-amber-800 text-[9px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {prod.warranty}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Zap className="h-5 w-5 text-[#FF9800] transition-transform duration-300 group-hover:scale-110" />
                    </motion.div>
                  </div>
                  
                  <h3 className="font-display font-black text-lg text-gray-950 group-hover:text-[#FF9800] transition-colors">{prod.name}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed font-semibold">{prod.desc}</p>
                  
                  <div className="pt-2">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest block mb-2">Key Specifications</span>
                    <ul className="space-y-1.5">
                      {prod.features.map((feat, idx) => (
                        <li key={idx} className="text-xs text-gray-600 font-medium flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9800]" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-6 border-t border-gray-50 mt-auto flex justify-between items-center bg-[#FFF8E1]/10">
                <div>
                  <span className="text-[9px] text-gray-400 uppercase tracking-wider block">Estimated Rate</span>
                  <span className="text-sm font-black font-mono text-gray-900">{prod.price}</span>
                </div>
                <motion.button
                  onClick={onBookSurveyClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-900 hover:bg-black text-white font-extrabold px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Inquire Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
