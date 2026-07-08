import React, { useState, useEffect } from 'react';
import { Sun, Menu, X, ChevronDown, Award, Shield, Phone, Mail, FileText, HelpCircle, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onBookClick: () => void;
  onSelectProduct?: (productName: string) => void;
}

export default function Navbar({
  currentPage,
  onPageChange,
  onBookClick,
  onSelectProduct,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [faqsOpen, setFaqsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    onPageChange(id);
    setMobileMenuOpen(false);
    setProductsOpen(false);
    setFaqsOpen(false);
  };

  const productItems = [
    { name: 'On Grid Solar System', id: 'on-grid' },
    { name: 'Off Grid Solar System', id: 'off-grid' },
    { name: 'Hybrid Solar System', id: 'hybrid' },
    { name: 'Rooftop Solar', id: 'rooftop' },
    { name: 'Solar Inverter', id: 'inverter' },
    { name: 'Solar Panel', id: 'panel' }
  ];

  const faqItems = [
    { name: 'Installation Queries', id: 'installation' },
    { name: 'Financial Queries', id: 'financial' },
    { name: 'Technical Queries', id: 'technical' }
  ];

  // Underline CSS styling for a modern sliding effect on hover
  const navLinkStyle = "relative py-2 text-xs uppercase tracking-wider font-extrabold transition-all hover:text-[#FF9800] cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#FF9800] after:transition-transform after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:origin-bottom-left";

  return (
    <motion.nav
      id="main-navbar"
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-[90] w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.05)] border-b border-gray-100/50 h-[90px]'
          : 'bg-white border-b border-gray-100 h-[90px]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex items-center justify-between h-full">
          
          {/* Logo */}
          <div
            id="nav-logo"
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => handleNavClick('home')}
          >
            <div className="relative">
              <motion.div 
                className="bg-[#FDB813] text-white p-2.5 rounded-full shadow-sm"
                whileHover={{ rotate: 180, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <Sun className="h-6 w-6 stroke-[2.5]" />
              </motion.div>
            </div>
            <div>
              <span className="font-display font-black text-xl tracking-tight text-gray-900 group-hover:text-[#FF9800] transition-colors">
                URJACON <span className="text-[#FF9800]">SOLAR</span>
              </span>
              <span className="text-[9px] font-mono block text-gray-500 font-bold tracking-widest uppercase leading-none mt-0.5">
                Premium Renewable Energy
              </span>
            </div>
          </div>

          {/* Center Menu */}
          <div className="hidden lg:flex items-center space-x-7" id="nav-center-menu">
            {/* Home */}
            <button
              onClick={() => handleNavClick('home')}
              className={`${navLinkStyle} ${
                currentPage === 'home' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              Home
            </button>

            {/* Industrial */}
            <button
              onClick={() => handleNavClick('industrial')}
              className={`${navLinkStyle} ${
                currentPage === 'industrial' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              Industrial
            </button>

            {/* PM Suryaghar */}
            <button
              onClick={() => handleNavClick('suryaghar')}
              className={`${navLinkStyle} ${
                currentPage === 'suryaghar' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              PM Suryaghar
            </button>

            {/* Solar Calculator */}
            <button
              onClick={() => handleNavClick('calculator')}
              className={`${navLinkStyle} ${
                currentPage === 'calculator' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              Solar Calculator
            </button>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setProductsOpen(true)}
                onClick={() => setProductsOpen(!productsOpen)}
                className="flex items-center gap-1 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:text-[#FF9800] cursor-pointer py-2 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#FF9800] after:transition-transform after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:origin-bottom-left"
              >
                Products <ChevronDown className="h-3 w-3" />
              </button>
              {productsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  onMouseLeave={() => setProductsOpen(false)}
                  className="absolute top-full left-0 mt-1 w-56 bg-white border border-gray-100 shadow-xl rounded-xl py-2 z-50"
                >
                  {productItems.map((prod) => (
                    <button
                      key={prod.id}
                      onClick={() => {
                        handleNavClick('products');
                        if (onSelectProduct) onSelectProduct(prod.id);
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-gray-700 hover:bg-[#FFF8E1] hover:text-[#FF9800] transition-all cursor-pointer"
                    >
                      {prod.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* FAQs Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setFaqsOpen(true)}
                onClick={() => setFaqsOpen(!faqsOpen)}
                className="flex items-center gap-1 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:text-[#FF9800] cursor-pointer py-2 relative after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#FF9800] after:transition-transform after:duration-300 after:scale-x-0 hover:after:scale-x-100 after:origin-bottom-left"
              >
                FAQs <ChevronDown className="h-3 w-3" />
              </button>
              {faqsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  onMouseLeave={() => setFaqsOpen(false)}
                  className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-100 shadow-xl rounded-xl py-2 z-50"
                >
                  {faqItems.map((faq) => (
                    <button
                      key={faq.id}
                      onClick={() => {
                        handleNavClick('faqs');
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-bold text-gray-700 hover:bg-[#FFF8E1] hover:text-[#FF9800] transition-all cursor-pointer"
                    >
                      {faq.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Blog */}
            <button
              onClick={() => handleNavClick('blog')}
              className={`${navLinkStyle} ${
                currentPage === 'blog' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              Blog
            </button>

            {/* About */}
            <button
              onClick={() => handleNavClick('about')}
              className={`${navLinkStyle} ${
                currentPage === 'about' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              About
            </button>

            {/* Contact */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`${navLinkStyle} ${
                currentPage === 'contact' ? 'text-[#FF9800] after:scale-x-100' : 'text-gray-800'
              }`}
            >
              Contact
            </button>

            {/* Track Application */}
            <button
              onClick={() => handleNavClick('customer')}
              className={`${navLinkStyle} ${
                currentPage === 'customer' ? 'text-[#FF9800] after:scale-x-100' : 'text-amber-600 font-black'
              }`}
            >
              Track Application
            </button>
          </div>

          {/* Right Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              onClick={onBookClick}
              whileHover={{ scale: 1.05, boxShadow: "0px 10px 25px rgba(253, 184, 19, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#FDB813] hover:bg-[#FF9800] text-gray-900 font-extrabold px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              Calculate Savings
            </motion.button>
          </div>

          {/* Mobile hamburger menu toggle button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-800 p-2.5 rounded-xl bg-gray-50 border border-gray-100 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden bg-white border-b border-gray-100 shadow-xl relative z-50 w-full"
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('industrial')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              Industrial
            </button>
            <button
              onClick={() => handleNavClick('suryaghar')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              PM Suryaghar
            </button>
            <button
              onClick={() => handleNavClick('calculator')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              Solar Calculator
            </button>

            {/* Products group */}
            <div className="border-t border-gray-50 pt-2 my-1">
              <span className="block px-4 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                Products
              </span>
              {productItems.map((prod) => (
                <button
                  key={prod.id}
                  onClick={() => {
                    handleNavClick('products');
                    if (onSelectProduct) onSelectProduct(prod.id);
                  }}
                  className="block w-full text-left pl-8 pr-4 py-1.5 text-xs font-bold text-gray-600 hover:text-[#FF9800]"
                >
                  {prod.name}
                </button>
              ))}
            </div>

            {/* FAQs group */}
            <div className="border-t border-gray-50 pt-2 my-1">
              <span className="block px-4 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                FAQs
              </span>
              {faqItems.map((faq) => (
                <button
                  key={faq.id}
                  onClick={() => handleNavClick('faqs')}
                  className="block w-full text-left pl-8 pr-4 py-1.5 text-xs font-bold text-gray-600 hover:text-[#FF9800]"
                >
                  {faq.name}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleNavClick('blog')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              Blog
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-extrabold text-gray-800 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl"
            >
              Contact
            </button>

            <button
              onClick={() => handleNavClick('customer')}
              className="block w-full text-left px-4 py-2 text-xs uppercase tracking-wider font-black text-amber-600 bg-amber-50 hover:bg-[#FFF8E1] hover:text-[#FF9800] rounded-xl border border-amber-100"
            >
              Track Application
            </button>

            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full bg-[#FDB813] hover:bg-[#FF9800] text-gray-900 font-extrabold py-3 rounded-full text-xs uppercase tracking-widest text-center shadow-md cursor-pointer block"
              >
                Calculate Savings
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
