import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  TrendingDown, 
  CheckCircle, 
  CheckCircle2,
  Building, 
  Wrench, 
  Award, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  User, 
  Calendar,
  Check,
  Percent,
  Clock,
  FileText,
  Loader2
} from 'lucide-react';
import { UP_DISTRICTS } from '../data/solarData';

// Robust Government Portrait with automated fallback in case of loading failures
function GovernmentLeaderPortrait({ 
  src, 
  alt, 
  initials, 
  bgColor,
  className = "w-[70px] h-[70px]"
}: { 
  src: string; 
  alt: string; 
  initials: string; 
  bgColor: string;
  className?: string;
}) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`${className} rounded-full flex flex-col items-center justify-center border-2 border-white shadow-md text-white font-display font-black tracking-wider bg-gradient-to-br ${bgColor} select-none`}>
        <span className="text-[8px] opacity-90 leading-none">GOVT</span>
        <span className="text-xs leading-tight mt-0.5">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={`${className} rounded-full object-cover object-top border-2 border-white shadow-md bg-slate-100`}
      referrerPolicy="no-referrer"
      loading="lazy"
    />
  );
}

// High-performance 60fps requestAnimationFrame numeric counter for dynamic values
function AnimatedCounter({ value, prefix = "₹", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const startValue = displayValue;
    const endValue = value;
    const duration = 1000; // 1 second smooth animation

    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Cubic easeOut: fast initial speed slowing down to target
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeProgress * (endValue - startValue) + startValue);
      setDisplayValue(current);

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(endValue);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value]);

  return <>{prefix}{displayValue.toLocaleString()}{suffix}</>;
}

interface HomeProps {
  onNavigate: (page: string) => void;
  onBookSurveyClick: () => void;
}

export default function Home({ onNavigate, onBookSurveyClick }: HomeProps) {
  // Calculator States
  const [calcBill, setCalcBill] = useState<number>(3500);
  const [calcDistrict, setCalcDistrict] = useState<string>('Lucknow');
  const [calcCapacity, setCalcCapacity] = useState<number>(3);
  
  // Calculator outputs
  const [monthlySaving, setMonthlySaving] = useState<number>(0);
  const [subsidy, setSubsidy] = useState<number>(0);
  const [lifetimeSaving, setLifetimeSaving] = useState<number>(0);
  const [installationCost, setInstallationCost] = useState<number>(0);
  const [customerFinalCost, setCustomerFinalCost] = useState<number>(0);
  const [monthlyUnitGen, setMonthlyUnitGen] = useState<number>(0);
  
  // Loading and highlight states
  const [isHomeCalculating, setIsHomeCalculating] = useState<boolean>(false);
  const [highlightHomeResults, setHighlightHomeResults] = useState<boolean>(false);
  const homeResultsRef = useRef<HTMLDivElement>(null);

  // Live premium real-time ticking states
  const [liveGen, setLiveGen] = useState<number>(3425);
  const [liveSaved, setLiveSaved] = useState<number>(14852.75);

  useEffect(() => {
    const genInterval = setInterval(() => {
      setLiveGen(prev => {
        const delta = Math.floor(Math.random() * 15) - 7;
        const next = prev + delta;
        return next >= 3200 && next <= 3800 ? next : 3425;
      });
    }, 1200);

    const saveInterval = setInterval(() => {
      setLiveSaved(prev => prev + 0.04);
    }, 150);

    return () => {
      clearInterval(genInterval);
      clearInterval(saveInterval);
    };
  }, []);

  // FAQ Accordion States
  const [activeFaqTab, setActiveFaqTab] = useState<'install' | 'financial' | 'technical'>('install');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Auto-recommend capacity (kW) based on Monthly Bill as per user's strict rules:
  // - 0 - 1000: 1KW
  // - 1000 - 2500: 2KW
  // - 2500 - 4500: 3KW
  // - 4500 - 7000: 5KW
  // - 7000+: 10KW
  useEffect(() => {
    let recommended = 3;
    if (calcBill <= 1000) {
      recommended = 1;
    } else if (calcBill <= 2500) {
      recommended = 2;
    } else if (calcBill <= 4500) {
      recommended = 3;
    } else if (calcBill <= 7000) {
      recommended = 5;
    } else {
      recommended = 10;
    }

    if (calcCapacity !== recommended) {
      setCalcCapacity(recommended);
    }
  }, [calcBill]);

  // Run calculation whenever bill or capacity changes
  useEffect(() => {
    calculateSolarBenefits();
  }, [calcBill, calcCapacity]);

  const calculateSolarBenefits = () => {
    // 1KW = 120 units/month, etc.
    const generationUnits = calcCapacity * 120;
    const saving = Math.min(calcBill, generationUnits * 7.5);
    
    let centralSubsidy = 0;
    if (calcCapacity === 1) centralSubsidy = 30000;
    else if (calcCapacity === 2) centralSubsidy = 60000;
    else if (calcCapacity >= 3) centralSubsidy = 78000;

    let stateSubsidy = Math.min(30000, calcCapacity * 15000);
    const totalSubsidyValue = centralSubsidy + stateSubsidy;

    let cumulativeSaving = 0;
    let currentYearSaving = saving * 12;
    for (let i = 0; i < 25; i++) {
      cumulativeSaving += currentYearSaving;
      currentYearSaving *= 1.03; // inflation
    }

    const estCost = calcCapacity * 58000;
    const finalCost = estCost - totalSubsidyValue;

    setMonthlySaving(Math.round(saving));
    setSubsidy(totalSubsidyValue);
    setLifetimeSaving(Math.round(cumulativeSaving));
    setInstallationCost(estCost);
    setCustomerFinalCost(Math.max(0, finalCost));
    setMonthlyUnitGen(generationUnits);
  };

  const handleRecalculate = () => {
    setIsHomeCalculating(true);
    setHighlightHomeResults(false);
    
    setTimeout(() => {
      calculateSolarBenefits();
      setIsHomeCalculating(false);
      setHighlightHomeResults(true);
      
      if (homeResultsRef.current) {
        homeResultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      
      setTimeout(() => setHighlightHomeResults(false), 2000);
    }, 1000);
  };

  const handleBookWithCalculatorDetails = () => {
    onBookSurveyClick();
  };

  // FAQ Lists
  const faqData = {
    install: [
      {
        q: "How much shadow-free rooftop area is required for a solar plant?",
        a: "Typically, a 1 kW solar rooftop system requires approximately 100 sq. ft. of clean, shadow-free area. Thus, a 3 kW system needs around 300 sq. ft."
      },
      {
        q: "Will my roof structure sustain the wind loads?",
        a: "Yes. URJACON SOLAR uses hot-dip structural structures designed and certified to withstand extreme wind velocities up to 150 km/h."
      },
      {
        q: "How long does the physical installation take?",
        a: "The physical mounting of structures, solar panels, and inverter wiring is completed within 2 to 3 days by our certified engineering team."
      }
    ],
    financial: [
      {
        q: "What is the PM Surya Ghar Central subsidy breakdown?",
        a: "For residential sector: ₹30,000 subsidy for 1 kW, ₹60,000 subsidy for 2 kW, and a maximum cap of ₹78,000 for 3 kW or higher systems."
      },
      {
        q: "How much additional subsidy does Uttar Pradesh state offer?",
        a: "The Govt of Uttar Pradesh offers a state subsidy bonus of ₹15,000 per kW, capped at a maximum of ₹30,000 for residential systems of 2 kW or higher."
      },
      {
        q: "What is the typical payback period of rooftop solar investment?",
        a: "With a high-efficiency on-grid system, the typical return on investment (payback period) is between 3 to 4 years, after which electricity is virtually free."
      }
    ],
    technical: [
      {
        q: "What is Net Metering and how does it work?",
        a: "Net Metering is a billing mechanism that credits solar energy system owners for the electricity they add to the state grid (MVVNL, PVVNL, etc.). Your bill is generated based on Net Consumed Units."
      },
      {
        q: "Do solar panels generate power during cloudy or rainy days?",
        a: "Yes, but with reduced efficiency. Solar panels absorb diffuse sunlight on cloudy days, maintaining around 15% to 25% of their peak generation capacity."
      },
      {
        q: "What maintenance is required for solar panels?",
        a: "Solar panels require basic, low-cost maintenance consisting of regular cleaning (washing with water) every 10-15 days to clear dust accumulation."
      }
    ]
  };

  const blogs = [
    {
      title: "How to Apply for PM Surya Ghar Subsidy in UP (2026 Guide)",
      excerpt: "Step-by-step registration instructions on the national docket to secure your ₹1.08 Lakhs total subsidy direct credit.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600",
      date: "July 05, 2026",
      readTime: "5 min read"
    },
    {
      title: "On-Grid vs Off-Grid vs Hybrid Solar: Which is Best for You?",
      excerpt: "A technical analysis on backup storage, load management, and regional electricity grid patterns in Uttar Pradesh.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600",
      date: "June 28, 2026",
      readTime: "8 min read"
    },
    {
      title: "Maximizing Solar ROI: 5 Critical Maintenance Best Practices",
      excerpt: "Simple washing routines, optimal shadow clearing, and digital inverter health diagnostics to keep generation at 100%.",
      image: "https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=600",
      date: "May 14, 2026",
      readTime: "4 min read"
    }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans relative">
      
      {/* Global subtle solar panel grid background pattern (3% opacity) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h60v60H0zm60 60h60v60H60z' fill='%23FDB813' fill-opacity='.15'/%3E%3Cpath d='M0 0h120v120H0zm2 2h116v116H2z' fill='none' stroke='%23FF9800' stroke-opacity='.2' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '120px 120px'
          }}
        />
      </div>
      
      {/* =======================================================
          1. PREMIUM HERO SECTION (Realistic Solar Government Subsidy Portal)
         ======================================================= */}
      <section className="relative h-auto min-h-0 lg:min-h-[850px] flex items-center py-20 sm:py-28 lg:py-32 overflow-hidden border-b border-gray-100 z-10">
        
        {/* Real Indian house rooftop solar panel image in background */}
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center -z-20" 
        />
        
        {/* White + Amber warm sunlight translucent gradient overlay (95% to 20%) */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/98 via-white/92 to-amber-500/15 -z-10" />

        {/* Slow moving sun-rays / Glow effect */}
        <div className="absolute top-0 right-0 w-[900px] h-[900px] bg-[radial-gradient(circle_at_center,rgba(254,243,199,0.35),transparent_65%)] -z-10 animate-sun-rays-drift pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Text Content - Richly descriptive and highly professional */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.05
                  }
                }
              }}
              className="lg:col-span-6 space-y-6 text-left"
            >
              <motion.span 
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 20 } }
                }}
                className="inline-flex items-center gap-2 bg-[#FEF3C7] border border-[#FDB813]/45 text-amber-900 text-[10.5px] px-4 py-2 rounded-full font-extrabold uppercase tracking-widest shadow-sm"
              >
                <Zap className="h-4 w-4 text-[#FF9800] fill-[#FF9800] animate-pulse" /> 
                PM SURYA GHAR NATIONAL APPROVED PARTNER
              </motion.span>
              
              <motion.h1 
                variants={{
                  hidden: { opacity: 0, y: 25 },
                  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 150, damping: 15 } }
                }}
                className="font-display font-black text-4xl sm:text-6xl leading-[1.08] tracking-tight text-slate-900"
              >
                Power Your Home <br />
                With <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 animate-text-shimmer font-black relative inline-block">
                  Solar Energy
                </span>
              </motion.h1>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="inline-block bg-gradient-to-r from-[#FFFBEB] to-transparent border-l-4 border-[#FDB813] p-3 rounded-r-xl"
              >
                <p className="text-sm font-semibold text-slate-700">
                  Direct Bank Benefit Transfer (DBT) Available
                </p>
                <p className="text-2xl sm:text-3xl font-black text-[#0B1B3D] mt-0.5">
                  Get Up To <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-500 animate-text-shimmer font-black">₹1,08,000 Subsidy</span>
                </p>
              </motion.div>

              <motion.p 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-lg font-medium"
              >
                Instantly qualify for combined Central Government subsidy (CFA) & Uttar Pradesh State solar bonuses. We provide certified end-to-end UPNEDA empanelled installations with smart bi-directional Net Metering.
              </motion.p>

              {/* Action Buttons */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="flex flex-wrap gap-4 pt-2"
              >
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#FDB813] opacity-30 rounded-full blur-md group-hover:opacity-55 transition-opacity animate-pulse" />
                  <button
                    onClick={() => {
                      const el = document.getElementById('calculator-section');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="relative bg-gradient-to-r from-[#FDB813] to-[#FF9800] hover:from-[#FF9800] hover:to-[#FDB813] text-slate-950 font-black px-8 py-4 rounded-full text-xs uppercase tracking-widest transition-all shadow-md hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer border border-[#FFD066]"
                  >
                    Calculate Subsidy
                  </button>
                </div>
                
                <button
                  onClick={onBookSurveyClick}
                  className="bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 hover:border-slate-300 font-extrabold px-8 py-4 rounded-full text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
                >
                  Book Free Rooftop Survey
                </button>
              </motion.div>

              {/* Badges / Trust points */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/60 max-w-md text-left"
              >
                <div className="hover:scale-105 transition-transform duration-300">
                  <span className="block text-lg font-black text-amber-600">25+ Years</span>
                  <span className="text-[9.5px] text-slate-500 font-bold uppercase tracking-wider block mt-0.5">Performance Warranty</span>
                </div>
                <div className="hover:scale-105 transition-transform duration-300">
                  <span className="block text-lg font-black text-amber-600">₹1.08 Lakh</span>
                  <span className="text-[9.5px] text-slate-500 font-bold uppercase tracking-wider block mt-0.5">Combined Subsidy Cap</span>
                </div>
                <div className="hover:scale-105 transition-transform duration-300">
                  <span className="block text-lg font-black text-amber-600">MNRE T1</span>
                  <span className="text-[9.5px] text-slate-500 font-bold uppercase tracking-wider block mt-0.5">Empanelled Materials</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: Premium Interactive 3D/Rooftop Diagram with moving energy flow and real-time counter */}
            <div className="lg:col-span-6 flex justify-center items-center relative z-10 w-full">
              <motion.div 
                className="relative w-full max-w-full sm:max-w-[480px] h-auto min-h-[380px] sm:min-h-[480px] bg-gradient-to-tr from-amber-500/10 to-white/40 border border-white/60 rounded-[52px] p-4 flex items-center justify-center overflow-visible shadow-[0_35px_70px_rgba(253,184,19,0.18)] backdrop-blur-md"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Real High-Quality residential solar panel installation image */}
                <div className="w-full h-[360px] sm:h-[440px] rounded-[42px] overflow-hidden relative group">
                  <img
                    src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=800"
                    alt="Premium House Solar Setup"
                    className="w-full h-full object-cover max-w-full transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Subtle solar shine animation line sweeping from left to right */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                  
                  {/* Dynamic Dark Gradient bottom overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent pointer-events-none" />

                  {/* SVG Energy Flow Overlay: Sunshine -> Rooftop panels -> Household appliances */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
                    {/* Floating Sun ray flow line */}
                    <path id="sun-ray-path-1" d="M 50,50 L 220,180" stroke="rgba(253, 184, 19, 0.4)" strokeWidth="3" strokeDasharray="6,6" fill="none" />
                    <circle r="5" fill="#FDB813" className="animate-particle-glow">
                      <animateMotion dur="3s" repeatCount="indefinite">
                        <mpath href="#sun-ray-path-1" />
                      </animateMotion>
                    </circle>

                    {/* Rooftop panels to Home power line */}
                    <path id="power-flow-path-1" d="M 220,180 Q 300,260 260,340" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="3.5" strokeDasharray="5,5" fill="none" />
                    <circle r="5.5" fill="#10B981" className="shadow-md">
                      <animateMotion dur="2.2s" repeatCount="indefinite">
                        <mpath href="#power-flow-path-1" />
                      </animateMotion>
                    </circle>
                  </svg>

                  {/* Interactive Real-Time Ticking savings dashboard card */}
                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 bg-slate-950/90 backdrop-blur-md border border-white/10 p-3.5 sm:p-5 rounded-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2 sm:pb-3 mb-2 sm:mb-3">
                      <div>
                        <span className="text-[8px] sm:text-[9px] text-[#FDB813] font-mono font-black uppercase tracking-widest block mb-0.5">PM SURYA GHAR LIVE SYNC</span>
                        <span className="text-white text-[11px] sm:text-xs font-extrabold block">Real-Time Savings Counter</span>
                      </div>
                      <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:gap-4">
                      <div>
                        <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase block">Active Power Yield</span>
                        <span className="text-white text-xs sm:text-sm font-black font-mono block mt-0.5">{liveGen} W</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold uppercase block">Total Saved (Aadhaar DBT)</span>
                        <span className="text-emerald-400 text-xs sm:text-sm font-black font-mono block mt-0.5">₹{liveSaved.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rotating Sun overlay at top left */}
                <motion.div
                  className="absolute -top-4 -left-4 z-20 text-amber-500 drop-shadow-[0_0_20px_rgba(253,184,19,0.6)] cursor-pointer"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                >
                  <Sun className="h-16 w-16" />
                </motion.div>

                {/* Floating Subsidy Card Overlay */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/95 backdrop-blur-md border border-amber-300 p-3 sm:p-4 rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl z-20 animate-float-slow text-left max-w-[140px] sm:max-w-[190px]">
                  <div className="flex items-center gap-1 text-amber-600 font-black text-[8px] sm:text-[9.5px] uppercase tracking-wider mb-1">
                    <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> MNRE APPROVED
                  </div>
                  <div className="text-lg sm:text-xl font-black text-slate-900 leading-none">₹1,08,000</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500 font-black uppercase mt-1 leading-normal">Combined Subsidy Credit</div>
                </div>

                {/* Floating Grid Synergy Status Badge */}
                <div className="absolute top-[45%] -left-3 sm:-left-4 bg-emerald-950/90 backdrop-blur-md border border-emerald-500/30 rounded-xl px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-left shadow-lg hidden sm:block">
                  <span className="text-[8px] text-emerald-400 font-mono font-bold block uppercase tracking-wider">UP-DISCOM CONNECTED</span>
                  <span className="text-white text-xs font-black block mt-0.5">✓ Bi-directional active</span>
                </div>

              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================
          1B. GOVERNMENT TRUST SECTION (Official Scheme Info Banner)
         ======================================================= */}
      <section className="relative -mt-8 mb-10 z-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white border border-slate-200 shadow-[0_15px_40px_rgba(15,23,42,0.06)] rounded-3xl overflow-hidden relative">
          
          {/* Indian Tricolor subtle top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1.5 flex">
            <div className="bg-[#FF9933] h-full flex-1" />
            <div className="bg-[#FFFFFF] h-full flex-1" />
            <div className="bg-[#128807] h-full flex-1" />
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Column 1: Official Portraits (Modi + Yogi) */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row items-center gap-6 border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8 text-center sm:text-left">
              <div className="flex -space-x-4">
                {/* PM Modi Portrait */}
                <div className="relative">
                  <GovernmentLeaderPortrait 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Narendra_Modi_Official_Portrait_2021.jpg/240px-Narendra_Modi_Official_Portrait_2021.jpg"
                    alt="PM Narendra Modi"
                    initials="NM"
                    bgColor="from-amber-500 to-orange-600"
                    className="w-[70px] h-[70px]"
                  />
                  <span className="absolute bottom-0 right-0 block w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white z-20" />
                </div>
                {/* CM Yogi Portrait */}
                <div className="relative z-10">
                  <GovernmentLeaderPortrait 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Yogi_Adityanath_in_2021.jpg/240px-Yogi_Adityanath_in_2021.jpg"
                    alt="CM Yogi Adityanath"
                    initials="YA"
                    bgColor="from-orange-500 to-yellow-500"
                    className="w-[70px] h-[70px]"
                  />
                  <span className="absolute bottom-0 right-0 block w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white z-20" />
                </div>
              </div>
              <div>
                <span className="text-[9px] text-amber-600 font-mono font-black uppercase tracking-widest block">ADMINISTERED BY</span>
                <h4 className="text-sm font-black text-slate-900 mt-0.5">Government of India & State of UP</h4>
                <p className="text-[10px] text-slate-500 font-semibold mt-1 leading-relaxed">
                  Jointly promoting clean energy and zero electricity bills under regional DISCOM guidelines.
                </p>
              </div>
            </div>

            {/* Column 2: Scheme Target Details */}
            <div className="lg:col-span-5 space-y-2 text-left">
              <div className="flex items-center gap-2">
                <span className="bg-amber-100 text-amber-900 text-[9px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wider border border-amber-200">
                  National Scheme
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">UPNEDA Empanelled Partner</span>
              </div>
              <h3 className="font-display font-black text-lg sm:text-xl text-slate-900">
                PM Surya Ghar Muft Bijli Yojana
              </h3>
              <p className="text-slate-600 text-[11px] font-medium leading-relaxed">
                Central Government Subsidy: Capped at <strong>₹78,000</strong> directly deposited via Aadhaar-linked DBT. <br />
                UP State Solar Support: Additional <strong>₹30,000</strong> UPNEDA domestic incentive credited after verification.
              </p>
            </div>

            {/* Column 3: Trust Badges / Verification */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center flex flex-col items-center justify-center hover:bg-amber-50/50 transition-colors">
                <ShieldCheck className="h-5 w-5 text-amber-600 mb-1" />
                <span className="text-[9.5px] font-black text-slate-800 block">MNRE APPROVED</span>
                <span className="text-[7.5px] text-slate-500 font-bold block mt-0.5">Verified Materials</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center flex flex-col items-center justify-center hover:bg-amber-50/50 transition-colors">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mb-1" />
                <span className="text-[9.5px] font-black text-slate-800 block">300 UNITS FREE</span>
                <span className="text-[7.5px] text-slate-500 font-bold block mt-0.5">Discom Synced</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================
          1C. ANIMATED STATISTICS COUNTER SECTION
         ======================================================= */}
      <section className="bg-[#F8FAFC] py-14 border-b border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            {/* Stat 1: Homes Solarized */}
            <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                <AnimatedCounter value={15000} prefix="" suffix="+" />
              </div>
              <h4 className="text-xs font-black text-[#FF9800] uppercase tracking-widest mt-2">Homes Solarized</h4>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-relaxed">
                Active residential installations generating green electricity across Uttar Pradesh.
              </p>
            </div>

            {/* Stat 2: Subsidy Assisted */}
            <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-emerald-500" />
              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                <AnimatedCounter value={100} prefix="₹" suffix=" Cr+" />
              </div>
              <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mt-2">Subsidy Assisted</h4>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-relaxed">
                Direct Benefit Transfer (DBT) funds processed and credited to consumer accounts.
              </p>
            </div>

            {/* Stat 3: Saving Years */}
            <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500" />
              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                <AnimatedCounter value={25} prefix="" suffix=" Years" />
              </div>
              <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mt-2">Savings Lifespan</h4>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-relaxed">
                Guaranteed tier-1 performance warrantied solar system lifecycle utility savings.
              </p>
            </div>

            {/* Stat 4: Approved Vendors */}
            <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center relative group overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-orange-500" />
              <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                <AnimatedCounter value={100} prefix="" suffix="% Verified" />
              </div>
              <h4 className="text-xs font-black text-orange-600 uppercase tracking-widest mt-2">Empanelled Partners</h4>
              <p className="text-[10px] text-slate-500 mt-1 font-semibold leading-relaxed">
                Adhering directly to ALMM Tier 1 module rules and strict safety regulations.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =======================================================
          2. CALCULATE SAVINGS SECTION (Urjacon style card, light yellow)
         ======================================================= */}
      <section id="calculator-section" className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <h2 className="font-display font-black text-2.5xl sm:text-4xl text-gray-900 tracking-tight">
              Solar Savings & Subsidy Calculator
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-2 font-semibold">
              Get an instant customized financial model for your rooftop.
            </p>
          </div>

                  {/* Yellow Card Panel */}
          <div className="bg-[#FFF8E1] border-2 border-[#FDB813]/40 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
            
            {/* Absolute accent patterns */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FDB813]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              
              {/* Inputs Column */}
              <div className="space-y-6 text-left">
                <span className="text-[10px] font-mono text-amber-800 font-bold uppercase tracking-wider block">
                  Step 1: Rooftop Specifications
                </span>

                {/* Monthly bill */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <label className="font-bold text-gray-700 uppercase">Average Monthly Bill</label>
                    <span className="font-mono font-black text-[#FF9800]">₹{calcBill.toLocaleString('en-IN')}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="20000"
                    step="100"
                    value={calcBill}
                    onChange={(e) => setCalcBill(Number(e.target.value))}
                    className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-[#FF9800]"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 font-mono">
                    <span>₹500</span>
                    <span>₹10,000</span>
                    <span>₹20,000+</span>
                  </div>
                </div>

                {/* Location District dropdown */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase block">Rooftop Location (UP District)</label>
                  <select
                    value={calcDistrict}
                    onChange={(e) => setCalcDistrict(e.target.value)}
                    className="w-full bg-white border border-[#FDB813]/30 rounded-xl p-3 text-xs text-gray-800 font-bold focus:outline-none focus:border-[#FF9800] cursor-pointer"
                  >
                    {UP_DISTRICTS.map((dist, i) => (
                      <option key={i} value={dist.name}>{dist.name}</option>
                    ))}
                  </select>
                </div>

                {/* Solar Requirement capacity selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700 uppercase block">Recommended Capacity (Auto-calculated)</label>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 5, 10].map((kw) => (
                      <button
                        key={kw}
                        type="button"
                        onClick={() => setCalcCapacity(kw)}
                        className={`py-2 text-xs font-black font-mono rounded-xl border transition-all cursor-pointer ${
                          calcCapacity === kw
                            ? 'bg-[#FF9800] text-white border-[#FF9800] shadow-md scale-105'
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-[#FFF8E1] hover:border-[#FDB813]'
                        }`}
                      >
                        {kw}kW
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-500 font-medium block mt-1">
                    💡 Bill of ₹{calcBill.toLocaleString('en-IN')} recommends a {calcCapacity}kW rooftop plant.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleRecalculate}
                  disabled={isHomeCalculating}
                  className="w-full bg-gray-900 hover:bg-black disabled:bg-gray-700 text-white font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer text-center flex items-center justify-center gap-2"
                >
                  {isHomeCalculating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-white" />
                      Calculating...
                    </>
                  ) : (
                    'Recalculate Savings Now'
                  )}
                </button>
              </div>

              {/* Outputs Column */}
              <div 
                ref={homeResultsRef}
                className={`bg-white border-2 rounded-2xl p-6 text-left shadow-md flex flex-col justify-between h-full transition-all duration-500 ${
                  highlightHomeResults 
                    ? 'border-amber-500 ring-4 ring-amber-400/30 ring-offset-2 scale-[1.01]' 
                    : 'border-[#FDB813]/20'
                }`}
              >
                {isHomeCalculating ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                    <Loader2 className="h-10 w-10 animate-spin text-[#FF9800]" />
                    <p className="text-gray-600 font-display font-bold text-sm animate-pulse">Running advanced solar benefit analysis...</p>
                    <p className="text-gray-400 text-[10px] font-mono">Loading PM Surya Ghar UP CFA subsidy matrix</p>
                  </div>
                ) : (
                  <>
                    <div>
                      <span className="text-[10px] font-mono text-green-600 font-bold uppercase tracking-wider block mb-3">
                        Step 2: Projected Returns & Subsidies
                      </span>

                      {/* Recommended system banner */}
                      <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 p-3.5 rounded-xl text-center mb-5">
                        <span className="text-[10px] text-orange-600 font-bold block uppercase tracking-wider mb-0.5">Recommended Solar System</span>
                        <span className="font-display font-extrabold text-[#FF9800] text-sm">
                          "{calcCapacity}KW Rooftop Solar Recommended"
                        </span>
                      </div>

                      <div className="space-y-4">
                        {/* Monthly Unit Gen */}
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Monthly Unit Generation</span>
                            <span className="text-xs font-semibold text-gray-500">Estimated output</span>
                          </div>
                          <span className="text-lg font-black font-mono text-gray-800">
                            <AnimatedCounter value={monthlyUnitGen} prefix="" suffix=" Units" />
                          </span>
                        </div>

                        {/* Installation Cost Estimate */}
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Installation Cost Estimate</span>
                            <span className="text-xs font-semibold text-gray-500">Market benchmark cost</span>
                          </div>
                          <span className="text-lg font-black font-mono text-gray-800">
                            <AnimatedCounter value={installationCost} />
                          </span>
                        </div>

                        {/* Subsidy total */}
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Subsidy Amount</span>
                            <span className="text-xs font-semibold text-gray-500">Central CFA + UP State Benefit</span>
                          </div>
                          <span className="text-lg font-black font-mono text-green-600">
                            <AnimatedCounter value={subsidy} />
                          </span>
                        </div>

                        {/* Customer Final Cost After Subsidy */}
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Customer Final Cost After Subsidy</span>
                            <span className="text-xs font-semibold text-gray-500">Net effective outlay</span>
                          </div>
                          <span className="text-lg font-black font-mono text-orange-600">
                            <AnimatedCounter value={customerFinalCost} />
                          </span>
                        </div>

                        {/* Monthly saving */}
                        <div className="flex justify-between items-center border-b border-gray-100 pb-2.5">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">Monthly Saving</span>
                            <span className="text-xs font-semibold text-gray-500">Utility Bill reduction</span>
                          </div>
                          <span className="text-lg font-black font-mono text-green-600">
                            <AnimatedCounter value={monthlySaving} suffix="/mo" />
                          </span>
                        </div>

                        {/* 25 Years Saving */}
                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider block">25 Year Saving</span>
                            <span className="text-xs font-semibold text-gray-500">Panel lifetime valuation</span>
                          </div>
                          <span className="text-lg font-black font-mono text-gray-900">
                            <AnimatedCounter value={lifetimeSaving} />
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-gray-100 space-y-3">
                      <button
                        onClick={handleBookWithCalculatorDetails}
                        className="w-full bg-[#FDB813] hover:bg-[#FF9800] text-gray-900 font-black py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md text-center block cursor-pointer"
                      >
                        Claim Government Subsidy &rarr;
                      </button>
                      <p className="text-[9px] text-gray-400 text-center font-medium">
                        *Calculations based on PM Surya Ghar guidelines and average electricity tariff rates of UP DISCOMs.
                      </p>
                    </div>
                  </>
                )}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =======================================================
          3. PM SURYA GHAR SCHEME SECTION (Left: Scheme Info, Right: Scheme Cards)
         ======================================================= */}
      <section className="bg-[#F8FAFC] py-20 border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Official Scheme Details & Portraits Info */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="bg-[#FEF3C7] border border-[#FDB813]/40 text-amber-950 text-[10.5px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block">
                National Solar Subsidy Program
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4.5xl leading-tight text-slate-900 tracking-tight">
                PM Surya Ghar Yojana Benefits
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-semibold">
                Under the visionary national rooftop solar mission, residential households in Uttar Pradesh can claim combined state and central capital subsidies. We assist with hassle-free filing, site verification, and speedy disbursement.
              </p>

              {/* Official Government Trust & Portrait Box (Modi + Yogi Portraits) */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row items-center gap-5">
                <div className="flex -space-x-3 shrink-0">
                  <GovernmentLeaderPortrait 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Narendra_Modi_Official_Portrait_2021.jpg/240px-Narendra_Modi_Official_Portrait_2021.jpg"
                    alt="PM Narendra Modi"
                    initials="NM"
                    bgColor="from-amber-500 to-orange-600"
                    className="w-[70px] h-[70px]"
                  />
                  <GovernmentLeaderPortrait 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Yogi_Adityanath_in_2021.jpg/240px-Yogi_Adityanath_in_2021.jpg"
                    alt="CM Yogi Adityanath"
                    initials="YA"
                    bgColor="from-orange-500 to-yellow-500"
                    className="w-[70px] h-[70px] relative z-10"
                  />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <span className="text-[9px] text-[#FDB813] font-mono font-black tracking-widest block uppercase">PM SURYA GHAR MUFT BIJLI YOJANA</span>
                  <h4 className="text-sm font-black text-slate-950">Joint Central & State Initiative</h4>
                  <p className="text-[11px] text-slate-500 font-bold leading-normal">
                    Administered by the Ministry of New and Renewable Energy (Government of India) & UPNEDA (Government of Uttar Pradesh).
                  </p>
                </div>
              </div>

              {/* Security DBT guarantee note */}
              <div className="bg-[#FFF8E1]/40 border-l-4 border-[#FDB813] p-4 rounded-r-xl">
                <p className="text-xs font-bold text-amber-900 leading-relaxed">
                  🔒 <strong>100% DBT Subsidy Guarantee:</strong> The Central Government CFA subsidy of up to ₹78,000 + UP State bonus support of up to ₹30,000 is directly credited to your Aadhaar-linked bank account within 30 days of Net Meter installation.
                </p>
              </div>
            </div>

            {/* Right Column: Scheme Info Grid (Central subsidy card, State support card, Free energy card, Discom grid sync card) */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden h-auto">
                {/* Subtle Indian tricolor top strip */}
                <div className="absolute top-0 left-0 right-0 h-1 flex">
                  <div className="bg-[#FF9933] h-full flex-1" />
                  <div className="bg-[#FFFFFF] h-full flex-1" />
                  <div className="bg-[#128807] h-full flex-1" />
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <div>
                    <span className="text-[8px] text-amber-600 font-mono font-black tracking-widest block uppercase">NATIONAL PORTAL DIRECTIVE</span>
                    <h4 className="text-sm font-black text-slate-900 mt-0.5">Approved Domestic Subsidy Portal</h4>
                  </div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase hidden sm:inline-block">ALMM Tier 1 Standard</span>
                </div>

                {/* Grid of 4 beautiful scheme cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Card 1: CFA Central Subsidy */}
                  <div className="border border-slate-100 bg-slate-50/50 hover:bg-amber-50/20 rounded-2xl p-4 transition-all text-left">
                    <span className="text-[10px] text-amber-700 font-extrabold uppercase block tracking-wider">CFA Central Subsidy</span>
                    <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                      <AnimatedCounter value={78000} prefix="₹" suffix="" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-snug">Paid directly to consumer bank via DBT.</p>
                  </div>

                  {/* Card 2: UP State Support */}
                  <div className="border border-slate-100 bg-slate-50/50 hover:bg-amber-50/20 rounded-2xl p-4 transition-all text-left">
                    <span className="text-[10px] text-amber-700 font-extrabold uppercase block tracking-wider">UPNEDA State Support</span>
                    <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                      <AnimatedCounter value={30000} prefix="₹" suffix="" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-snug">Additional UP state subsidy credit incentive.</p>
                  </div>

                  {/* Card 3: Free Electricity */}
                  <div className="border border-slate-100 bg-slate-50/50 hover:bg-amber-50/20 rounded-2xl p-4 transition-all text-left">
                    <span className="text-[10px] text-emerald-700 font-extrabold uppercase block tracking-wider">Monthly Free Energy</span>
                    <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                      <AnimatedCounter value={300} prefix="" suffix=" Units" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-snug">Zero billing limits for standard consumption.</p>
                  </div>

                  {/* Card 4: Net Metering */}
                  <div className="border border-slate-100 bg-slate-50/50 hover:bg-amber-50/20 rounded-2xl p-4 transition-all text-left">
                    <span className="text-[10px] text-blue-700 font-extrabold uppercase block tracking-wider">Discom Grid Sync</span>
                    <div className="text-2xl font-black text-slate-900 font-mono mt-1">
                      <AnimatedCounter value={100} prefix="" suffix="% Automatic" />
                    </div>
                    <p className="text-[11px] text-slate-500 font-semibold mt-1 leading-snug">Reverse metering feed export sync.</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <button
                    onClick={onBookSurveyClick}
                    className="w-full sm:w-auto bg-[#FDB813] hover:bg-[#FF9800] text-slate-950 font-black px-8 py-3.5 rounded-full text-xs uppercase tracking-widest transition-all shadow-md active:scale-95 cursor-pointer text-center"
                  >
                    Apply For Subsidy Now
                  </button>
                  <span className="text-[9.5px] text-slate-400 font-bold uppercase">Certified Solar Vendor</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================
          4. PRODUCT SECTION (Grid cards, white with shadow and yellow hover)
         ======================================================= */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
              Premium Hardware
            </span>
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-none text-gray-900 tracking-tight">
              Our High-Efficiency Solar Products
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 leading-relaxed font-semibold">
              Procure and install highly efficient, ALMM empanelled solar systems backed by a 25-year structural output warranty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: On Grid Solar System */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=500"
                    alt="On Grid Solar System"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                  
                  <span className="absolute top-4 left-4 bg-[#FDB813] text-gray-950 text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Best Seller
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    On Grid Solar System
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    Ideal for residential apartments with active grid connectivity. Safely exports excess production to state lines, reducing bills directly.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ 25 Yrs Panel Output Warranty</li>
                    <li>✔ Smart Net Meter Sync</li>
                    <li>✔ Direct DBT Subsidy Eligible</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">Government Subsidy Fit</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Card 2: Off Grid Solar System */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=500"
                    alt="Off Grid Solar"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                  
                  <span className="absolute top-4 left-4 bg-gray-900 text-white text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    With Batteries
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    Off Grid Solar System
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    Self-sustained solar power package integrated with advanced tubular or lithium battery storage, providing 24/7 continuous backup.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ 100% Independent Power Grid</li>
                    <li>✔ Advanced Lithium Battery Pack</li>
                    <li>✔ Perfect for Power-Cut Areas</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">24/7 Power Security</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Card 3: Hybrid Solar System */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=500"
                    alt="Hybrid Solar System"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                  
                  <span className="absolute top-4 left-4 bg-[#FF9800] text-white text-[9px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    Ultimate Tech
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    Hybrid Solar System
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    Combine the financial advantages of Net Metering with the physical security of active emergency battery backup power banks.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ Net Metering + Active Backup</li>
                    <li>✔ Smart Power Source Routing</li>
                    <li>✔ Remote App Diagnostics</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">Highly Recommended</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Card 4: Rooftop Solar Structures */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=500"
                    alt="Rooftop Solar structure"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    Rooftop Solar Structures
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    High-strength, rust-proof hot-dip galvanized mounting structures and structures. Custom raised layouts bypass roof shadows cleanly.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ Rust-Proof Galvanization</li>
                    <li>✔ Certified to 150 km/h Wind</li>
                    <li>✔ Raised Structures Available</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">Civil Structural Excellence</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Card 5: Solar Inverter */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=500"
                    alt="Solar Inverter"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    Solar Inverter
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    Intelligent high-efficiency grid-tied solar string inverters with built-in Wi-Fi and Bluetooth transmitters for real-time mobile tracking.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ Up to 98.6% Conversion Yield</li>
                    <li>✔ Real-Time Mobile App Tracking</li>
                    <li>✔ Dual MPPT Tracking Technology</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">Smart Power Analytics</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

            {/* Card 6: Solar Panel */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ 
                y: -8, 
                boxShadow: "0 20px 45px rgba(253, 184, 19, 0.08)", 
                borderColor: "rgba(253, 184, 19, 0.4)" 
              }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white border border-gray-100 rounded-[28px] overflow-hidden shadow-md flex flex-col justify-between text-left cursor-pointer"
            >
              <div>
                <div className="h-[250px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=500"
                    alt="Solar Panel close-up"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                  {/* Premium Solar Shine Shimmer Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-solar-shine pointer-events-none" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-black text-lg text-gray-900 group-hover:text-[#FF9800] transition-colors">
                    Solar Panel (Mono PERC / Bifacial)
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                    High-yield monocrystalline silicon solar cells with anti-reflective coatings, delivering maximum power outputs even on hot summer afternoons.
                  </p>
                  <ul className="text-[11px] text-gray-500 space-y-1 pl-1 font-bold">
                    <li>✔ 22.5%+ High Conversion Efficiency</li>
                    <li>✔ Low Light Power Generation</li>
                    <li>✔ ALMM Approved Indian Brands</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex justify-between items-center bg-[#FFF8E1]/20">
                <span className="text-[11px] text-amber-800 font-mono font-bold uppercase">Monocrystalline Power</span>
                <button onClick={onBookSurveyClick} className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3 animate-pulse" />
                </button>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =======================================================
          5. WHY CHOOSE US (Features/Badges)
         ======================================================= */}
      <section className="bg-[#F8FAFC] py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
              Our Core Strengths
            </span>
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-none text-gray-900 tracking-tight">
              Why Homeowners Trust Us
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 leading-relaxed font-semibold">
              Uncompromising safety, guaranteed government clearances, and expert installations backing every single rooftop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            
            {/* Box 1: 25 Years Warranty */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center mb-4">
                <Award className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h4 className="font-bold text-gray-950 text-sm">25 Years Warranty</h4>
              <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
                Guaranteed linear power output performance across two and a half decades.
              </p>
            </div>

            {/* Box 2: Government Approved */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center mb-4">
                <Building className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h4 className="font-bold text-gray-950 text-sm">Govt. Empanelled</h4>
              <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
                Natively approved installer under UPNEDA state agency and national PM scheme.
              </p>
            </div>

            {/* Box 3: Fast Installation */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h4 className="font-bold text-gray-950 text-sm">Fast Installation</h4>
              <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
                Hassle-free physical setup completed in 48-72 working hours.
              </p>
            </div>

            {/* Box 4: Expert Engineers */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center mb-4">
                <Wrench className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h4 className="font-bold text-gray-950 text-sm">Expert Engineers</h4>
              <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
                Certified electrical and structural design engineers managing structural audits.
              </p>
            </div>

            {/* Box 5: Subsidy Assistance */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center mb-4">
                <Percent className="h-6 w-6 stroke-[2.5]" />
              </div>
              <h4 className="font-bold text-gray-950 text-sm">Subsidy Support</h4>
              <p className="text-gray-500 text-[11px] mt-2 leading-relaxed">
                End-to-end documentation filing on state dockets for automatic DBT payout.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* =======================================================
          6. INSTALLATION PROCESS (Timeline style with connecting lines)
         ======================================================= */}
      <section className="bg-white py-20 border-b border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
              Workflow Guide
            </span>
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-none text-gray-900 tracking-tight">
              Simple 5-Step Process
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 leading-relaxed font-semibold">
              From initial registration request to reverse net-meter sync, we manage every milestone.
            </p>
          </div>

          <div className="relative">
            {/* Animated continuous connection line for desktop with golden pulse */}
            <div className="absolute top-[42px] left-[10%] right-[10%] h-[3px] bg-gray-100 hidden lg:block -z-10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                className="w-[40%] h-full bg-gradient-to-r from-transparent via-[#FF9800] to-transparent shadow-[0_0_8px_rgba(255,152,0,0.8)]"
              />
            </div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.15 }
                }
              }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 text-center relative z-10"
            >
              
              {/* Step 1: Apply */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
                }}
                className="space-y-4 group"
              >
                <div className="w-20 h-20 bg-[#FFF8E1] border-4 border-white rounded-full flex items-center justify-center mx-auto shadow-md group-hover:scale-110 group-hover:border-[#FDB813] transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FDB813]/40 group-hover:rotate-45 transition-transform duration-700" />
                  <span className="font-display font-black text-2xl text-gray-900 relative z-10">01</span>
                </div>
                <h4 className="font-bold text-gray-950 text-base group-hover:text-[#FF9800] transition-colors">1. Online Apply</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                  Submit your consumer monthly bill inquiry via our portal layout.
                </p>
              </motion.div>

              {/* Step 2: Survey */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
                }}
                className="space-y-4 group"
              >
                <div className="w-20 h-20 bg-[#FFF8E1] border-4 border-white rounded-full flex items-center justify-center mx-auto shadow-md group-hover:scale-110 group-hover:border-[#FDB813] transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FDB813]/40 group-hover:rotate-45 transition-transform duration-700" />
                  <span className="font-display font-black text-2xl text-gray-900 relative z-10">02</span>
                </div>
                <h4 className="font-bold text-gray-950 text-base group-hover:text-[#FF9800] transition-colors">2. Physical Survey</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                  On-site physical inspection to review shadow layouts and load capacity.
                </p>
              </motion.div>

              {/* Step 3: Installation */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
                }}
                className="space-y-4 group"
              >
                <div className="w-20 h-20 bg-[#FFF8E1] border-4 border-white rounded-full flex items-center justify-center mx-auto shadow-md group-hover:scale-110 group-hover:border-[#FDB813] transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FDB813]/40 group-hover:rotate-45 transition-transform duration-700" />
                  <span className="font-display font-black text-2xl text-gray-900 relative z-10">03</span>
                </div>
                <h4 className="font-bold text-gray-950 text-base group-hover:text-[#FF9800] transition-colors">3. Setup & Installation</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                  Certified crews safely mount high wind-resistant structural stands and panels.
                </p>
              </motion.div>

              {/* Step 4: Net Meter */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
                }}
                className="space-y-4 group"
              >
                <div className="w-20 h-20 bg-[#FFF8E1] border-4 border-white rounded-full flex items-center justify-center mx-auto shadow-md group-hover:scale-110 group-hover:border-[#FDB813] transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FDB813]/40 group-hover:rotate-45 transition-transform duration-700" />
                  <span className="font-display font-black text-2xl text-gray-900 relative z-10">04</span>
                </div>
                <h4 className="font-bold text-gray-950 text-base group-hover:text-[#FF9800] transition-colors">4. Net Meter Sync</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                  Replace traditional utilities meter with smart bi-directional utility meter.
                </p>
              </motion.div>

              {/* Step 5: Subsidy */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.85, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
                }}
                className="space-y-4 group"
              >
                <div className="w-20 h-20 bg-[#FFF8E1] border-4 border-white rounded-full flex items-center justify-center mx-auto shadow-md group-hover:scale-110 group-hover:border-[#FDB813] transition-all duration-300 relative">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#FDB813]/40 group-hover:rotate-45 transition-transform duration-700" />
                  <span className="font-display font-black text-2xl text-gray-900 relative z-10">05</span>
                </div>
                <h4 className="font-bold text-gray-950 text-base group-hover:text-[#FF9800] transition-colors">5. Direct Subsidy</h4>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                  National docket filing completed for automatic Aadhaar-linked bank payout.
                </p>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* =======================================================
          7. FAQ SECTION (Accordion categories)
         ======================================================= */}
      <section className="bg-[#F8FAFC] py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
              FAQ Portal
            </span>
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-none text-gray-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 leading-relaxed font-semibold">
              Find instant, clear answers to common installation, financial, and grid questions.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex justify-center space-x-2 mb-8 bg-white border border-gray-100 p-1.5 rounded-2xl shadow-sm">
            <button
              onClick={() => { setActiveFaqTab('install'); setExpandedFaq(null); }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeFaqTab === 'install'
                  ? 'bg-[#FDB813] text-gray-950 font-black shadow-sm'
                  : 'text-gray-500 hover:text-[#FF9800] hover:bg-gray-50'
              }`}
            >
              Installation
            </button>
            <button
              onClick={() => { setActiveFaqTab('financial'); setExpandedFaq(null); }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeFaqTab === 'financial'
                  ? 'bg-[#FDB813] text-gray-950 font-black shadow-sm'
                  : 'text-gray-500 hover:text-[#FF9800] hover:bg-gray-50'
              }`}
            >
              Financial & Subsidy
            </button>
            <button
              onClick={() => { setActiveFaqTab('technical'); setExpandedFaq(null); }}
              className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                activeFaqTab === 'technical'
                  ? 'bg-[#FDB813] text-gray-950 font-black shadow-sm'
                  : 'text-gray-500 hover:text-[#FF9800] hover:bg-gray-50'
              }`}
            >
              Technical / Grid
            </button>
          </div>

          {/* Accordion List */}
          <div className="space-y-4 text-left">
            {faqData[activeFaqTab].map((item, index) => {
              const isExpanded = expandedFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
                >
                  <button
                    onClick={() => setExpandedFaq(isExpanded ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between font-bold text-gray-950 text-sm sm:text-base text-left hover:text-[#FF9800] transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    {isExpanded ? <ChevronUp className="h-5 w-5 text-[#FF9800]" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-50 font-semibold">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* =======================================================
          8. BLOG SECTION (Solar cards with high-quality images)
         ======================================================= */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
              Solar Knowledge Portal
            </span>
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-none text-gray-900 tracking-tight">
              Latest Renewable Insights
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-3 leading-relaxed font-semibold">
              Read our highly informative technical logs, policy updates, and domestic structural guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog, idx) => (
              <div
                key={idx}
                className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-[#FDB813]/40 transition-all duration-300 flex flex-col justify-between text-left cursor-pointer"
                onClick={() => onNavigate('blog')}
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                      }}
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-[10px] text-gray-400 font-mono font-bold uppercase">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="font-display font-black text-base text-gray-950 group-hover:text-[#FF9800] transition-colors leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed font-semibold">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>
                <div className="p-6 pt-0 border-t border-gray-50 mt-4 flex items-center text-xs font-black text-[#FF9800] hover:underline">
                  Read Full Post &rarr;
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
