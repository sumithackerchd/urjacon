import React from 'react';
import { Sun, MapPin, Mail, Phone, ExternalLink, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer 
      id="urjacon-footer" 
      className="bg-[#FFFFFF] text-gray-600 relative overflow-hidden rounded-t-[40px] sm:rounded-t-[48px] shadow-[0_-15px_40px_rgba(0,0,0,0.03)] border-t-0 text-left z-20 pb-12"
    >
      {/* Top yellow/orange gradient accent line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-[#FDB813] to-[#FF9800]" />

      {/* Slow moving decorative background solar panel pattern */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none z-0">
        <motion.div 
          className="w-[200%] h-[200%] absolute"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h30v30H0zm30 30h30v30H30z' fill='%23FDB813' fill-opacity='.15' fill-rule='evenodd'/%3E%3Cpath d='M0 0h60v60H0zm1 1h58v58H1z' fill='none' stroke='%23FF9800' stroke-opacity='.25' stroke-width='1'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}
          animate={{
            x: ['0%', '-25%'],
            y: ['0%', '-25%'],
          }}
          transition={{
            duration: 35,
            ease: 'linear',
            repeat: Infinity,
          }}
        />
      </div>

      {/* Floating Solar Icons in the background for premium tech-depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          className="absolute top-12 left-[10%] opacity-25 text-amber-500"
          animate={{ 
            y: [0, -15, 0], 
            rotate: 360,
            scale: [1, 1.15, 1]
          }}
          transition={{ 
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <Sun className="h-10 w-10 stroke-[1.5] drop-shadow-[0_0_8px_rgba(253,184,19,0.3)]" />
        </motion.div>
        <motion.div 
          className="absolute bottom-16 right-[12%] opacity-15 text-orange-400"
          animate={{ y: [0, 15, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="h-6 w-6" />
        </motion.div>
        <motion.div 
          className="absolute top-24 right-[25%] opacity-15 text-amber-500"
          animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <ShieldCheck className="h-7 w-7" />
        </motion.div>
      </div>

      {/* Yellow wave design at the bottom of the footer */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden pointer-events-none opacity-10 z-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-full text-[#FDB813]" preserveAspectRatio="none">
          <path d="M0,64L48,58.7C96,53,192,43,288,53.3C384,64,480,96,576,106.7C672,117,768,107,864,96C960,85,1056,75,1152,74.7C1248,75,1344,85,1392,90.7L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-100">
          
          {/* COLUMN 1: Logo + About */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-3.5 cursor-pointer group" onClick={() => onNavigate('home')}>
              <motion.div 
                className="bg-[#FFF8E1] border border-[#FDB813]/25 p-2.5 rounded-2xl text-gray-950 shadow-sm"
                whileHover={{ scale: 1.1, rotate: 15 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Sun className="h-5 w-5 text-[#FF9800] stroke-[2.5]" />
              </motion.div>
              <div>
                <span className="font-display font-black text-xl text-gray-900 tracking-tight block">
                  URJACON <span className="text-[#FF9800]">SOLAR</span>
                </span>
                <span className="text-[9px] font-mono block text-gray-400 tracking-widest uppercase leading-none font-bold">
                  Premium Renewable Energy
                </span>
              </div>
            </div>
            
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-sm font-medium">
              Premium rooftop solar solutions for Uttar Pradesh homes. Leading the clean energy transition with certified engineering, seamless net-metering synchronization, and direct MNRE subsidy credits.
            </p>

            <div className="text-xs space-y-3 font-semibold text-gray-600">
              <div className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-[#FF9800]">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span className="group-hover:text-[#FF9800] transition-colors">Noida HQ, Uttar Pradesh, India</span>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-[#FF9800]">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <a href="mailto:support@urjacon-solar.com" className="group-hover:text-[#FF9800] transition-colors">support@urjacon-solar.com</a>
              </div>
              <div className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-[#FF9800]">
                  <Phone className="h-3.5 w-3.5 animate-pulse" />
                </div>
                <a href="tel:18001803002" className="group-hover:text-[#FF9800] transition-colors font-mono">1800-180-3002 (Toll Free)</a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-black text-gray-900 text-xs uppercase tracking-widest border-l-2 border-[#FDB813] pl-2.5 font-mono">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-gray-500">
              {['home', 'about', 'industrial', 'suryaghar', 'contact'].map((item) => (
                <li key={item}>
                  <button 
                    onClick={() => onNavigate(item)} 
                    className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left"
                  >
                    {item === 'home' ? 'Home Portal' : item === 'about' ? 'About Us' : item === 'industrial' ? 'Industrial Solar' : item === 'suryaghar' ? 'PM Suryaghar' : 'Contact Support'}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: Solar Products */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-black text-gray-900 text-xs uppercase tracking-widest border-l-2 border-[#FDB813] pl-2.5 font-mono">
              Solar Products
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-gray-500">
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  On-Grid Solar Systems
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Off-Grid Energy Storage
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Hybrid Smart Inverters
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Elevated Mounting Structures
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Monocrystalline PERC Panels
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: Support Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-black text-gray-900 text-xs uppercase tracking-widest border-l-2 border-[#FDB813] pl-2.5 font-mono">
              Support Links
            </h4>
            <ul className="space-y-2.5 text-xs font-bold text-gray-500">
              <li>
                <button onClick={() => onNavigate('faqs')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  FAQs & Feasibility Directory
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('blog')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Solar Knowledge Blog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Privacy & Data Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  UPNEDA Empanelled Certificates
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('installer-login')} className="hover:text-[#FF9800] hover:translate-x-1 text-gray-500 transition-all cursor-pointer block text-left">
                  Vendor Portal Login
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM: Yellow/Orange Gradient Rounded Copyright Bar */}
        <div className="mt-8" id="footer-copyright-bar">
          <motion.div 
            className="bg-gradient-to-r from-[#FDB813] to-[#FF9800] text-gray-950 rounded-2xl sm:rounded-full py-4 px-8 sm:px-12 flex flex-col sm:flex-row justify-between items-center gap-3 shadow-md border border-[#FDB813]/20"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span className="text-xs font-black tracking-wide text-center sm:text-left text-zinc-950">
              Copyright © 2026 Urjacon Solar | Sumit Goswami | All rights reserved. 
            </span>
            <span className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-950 flex items-center gap-1">
              APPROVED MNRE SOLAR INSTALLER ☀️
            </span>
          </motion.div>
        </div>

      </div>
    </footer>
  );
}
