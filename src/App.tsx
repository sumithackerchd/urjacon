import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import IndustrialPage from './components/IndustrialPage';
import SuryagharPage from './components/SuryagharPage';
import ProductsPage from './components/ProductsPage';
import BlogPage from './components/BlogPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import InstallerPanelPage from './components/InstallerPanelPage';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import SolarCalculatorPage from './components/SolarCalculatorPage';
import CustomerPortal from './components/CustomerPortal';
import { Lead } from './types';
import { MOCK_LEADS } from './data/solarData';
import { Sparkles, X, Phone, Mail, MessageSquare } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedProductCategory, setSelectedProductCategory] = useState<string>('all');

  // Load leads from local storage or fall back to mock data
  const [leads, setLeads] = useState<Lead[]>(() => {
    const saved = localStorage.getItem('urjacon_leads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved leads', e);
      }
    }
    return MOCK_LEADS;
  });

  // Synchronize state with URL pathname on mount and navigation
  useEffect(() => {
    const handleLocationSync = () => {
      const path = window.location.pathname;
      if (path === '/admin') {
        setCurrentPage('admin');
      } else if (path === '/installer') {
        setCurrentPage('installer');
      } else if (path === '/vendor') {
        setCurrentPage('vendor');
      } else if (path === '/customer') {
        setCurrentPage('customer');
      } else {
        const cleanPath = path.slice(1);
        const validPages = ['home', 'industrial', 'suryaghar', 'products', 'blog', 'about', 'contact', 'installer-login', 'calculator', 'vendor', 'customer'];
        if (validPages.includes(cleanPath)) {
          setCurrentPage(cleanPath);
        }
      }
    };

    window.addEventListener('popstate', handleLocationSync);
    handleLocationSync();
    return () => window.removeEventListener('popstate', handleLocationSync);
  }, []);

  // Update browser history path when changing page views
  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    let targetPath = `/${page}`;
    if (page === 'home') targetPath = '/';
    else if (page === 'admin') targetPath = '/admin';
    else if (page === 'installer') targetPath = '/installer';
    else if (page === 'vendor') targetPath = '/vendor';
    else if (page === 'customer') targetPath = '/customer';

    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  };

  // Reset scroll on transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const handleFormSubmit = (newLead: Lead) => {
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleUpdateStatus = (id: string, newStatus: Lead['status']) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, status: newStatus } : lead))
    );
  };

  const handleUpdateNotes = (id: string, newNotes: string) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, notes: newNotes } : lead))
    );
  };

  const handleDeleteLead = (id: string) => {
    if (confirm('Are you sure you want to delete this customer record?')) {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    }
  };

  const handleAddManualLead = (lead: Lead) => {
    setLeads((prev) => [lead, ...prev]);
  };

  // Render Page Component
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            onNavigate={handlePageChange}
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
          />
        );
      case 'industrial':
        return (
          <IndustrialPage
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
          />
        );
      case 'suryaghar':
        return (
          <SuryagharPage
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
          />
        );
      case 'products':
        return (
          <ProductsPage
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
            selectedCategory={selectedProductCategory}
          />
        );
      case 'blog':
        return <BlogPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'calculator':
        return (
          <SolarCalculatorPage
            onCalculateComplete={(capacity, bill, area) => {
              console.log(`Solar calculation: ${capacity} kW, bill ₹${bill}, area ${area} sqft`);
            }}
            onNavigateToBooking={() => setIsBookingModalOpen(true)}
          />
        );
      case 'faqs':
        // Scroll to calculator or FAQ block on home page
        return (
          <Home
            onNavigate={handlePageChange}
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
          />
        );
      case 'customer':
        return <CustomerPortal />;
      case 'admin':
      case 'installer':
      case 'vendor':
      case 'installer-login':
        return (
          <InstallerPanelPage
            leads={leads}
            onUpdateStatus={handleUpdateStatus}
            onUpdateNotes={handleUpdateNotes}
            onDeleteLead={handleDeleteLead}
            onAddManualLead={handleAddManualLead}
            isAdmin={isAdmin}
            setIsAdmin={setIsAdmin}
          />
        );
      default:
        return (
          <Home
            onNavigate={handlePageChange}
            onBookSurveyClick={() => setIsBookingModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans flex flex-col justify-between selection:bg-[#FDB813] selection:text-gray-950 transition-colors duration-300">
      
      <div>
        {/* Sticky Header Navbar */}
        <Navbar
          currentPage={currentPage}
          onPageChange={handlePageChange}
          onBookClick={() => setIsBookingModalOpen(true)}
          onSelectProduct={(id) => {
            setSelectedProductCategory(id);
            handlePageChange('products');
          }}
        />

        {/* Top Announcement Bar */}
        <div className="bg-gradient-to-r from-[#FDB813] via-[#FF9800] to-yellow-400 text-gray-950 text-center py-2 px-4 text-[11px] sm:text-xs font-black flex flex-wrap items-center justify-center gap-1.5 shadow-sm relative z-40">
          <Sparkles className="h-4 w-4 text-gray-950 animate-pulse" />
          <span>PM SURYA GHAR NATIONAL SCHEME ACTIVE: Get up to <span className="underline font-black">₹1.08 Lakhs total subsidy</span> instantly.</span>
          <button
            onClick={() => {
              handlePageChange('calculator');
            }}
            className="underline text-gray-950 font-black hover:text-gray-900 ml-1.5 transition-colors uppercase tracking-wider text-[10px] cursor-pointer"
          >
            Calculate Direct Savings &gt;
          </button>
        </div>

        {/* Main Workspace content */}
        <main className="flex-1">
          {renderPage()}
        </main>
      </div>

      {/* Slide-over Inquiry modal popup */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm cursor-pointer"
            onClick={() => setIsBookingModalOpen(false)}
          />
          <div className="bg-white border border-gray-100 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto relative z-10 shadow-2xl p-1">
            <div className="absolute top-4 right-4 z-[160]">
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="bg-gray-100 hover:bg-gray-200 border border-gray-200 hover:border-gray-300 text-gray-500 hover:text-gray-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            
            <InquiryForm
              initialCapacity={3}
              initialMonthlyBill={3500}
              initialRoofArea={350}
              onFormSubmit={(newLead) => {
                handleFormSubmit(newLead);
                // Optionally let modal stay open to show ticket
              }}
            />
          </div>
        </div>
      )}

      {/* Floating Action Buttons Stack (WhatsApp Green, Call Orange, Mail Blue) */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
        {/* WhatsApp Button (Green) */}
        <motion.a
          href="https://wa.me/9118001803002"
          target="_blank"
          rel="noopener noreferrer"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ 
            scale: 1.12, 
            boxShadow: "0 0 20px rgba(37, 211, 102, 0.6)" 
          }}
          className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl active:scale-95 cursor-pointer animate-none"
          title="Chat on WhatsApp"
        >
          <span className="absolute right-16 scale-0 group-hover:scale-100 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap transition-all duration-200 origin-right pointer-events-none">
            Chat on WhatsApp
          </span>
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.49 1.966 14.032 1.94 11.4 1.94c-5.439 0-9.864 4.373-9.868 9.803-.001 1.814.488 3.59 1.415 5.132l-.93 3.397 3.49-.916zm12.361-7.142c-.29-.145-1.714-.848-1.979-.944-.264-.096-.456-.145-.648.145-.191.29-.741.944-.908 1.135-.166.191-.333.215-.623.072-.29-.145-1.223-.451-2.33-1.439-.861-.767-1.443-1.716-1.611-2.005-.168-.29-.018-.445.127-.589.13-.13.29-.338.435-.507.145-.169.191-.29.289-.483.097-.193.048-.361-.024-.507-.072-.145-.648-1.56-.888-2.137-.233-.561-.471-.484-.648-.493-.168-.008-.36-.008-.552-.008-.193 0-.507.072-.771.361-.264.29-1.01 1.01-1.01 2.463 0 1.453 1.059 2.853 1.206 3.048.147.194 2.083 3.18 5.046 4.463.705.305 1.256.488 1.684.624.709.226 1.354.194 1.864.118.568-.085 1.714-.7 1.954-1.373.24-.674.24-1.253.168-1.373-.072-.12-.264-.193-.553-.338z"/>
          </svg>
        </motion.a>

        {/* Call Button (Orange) */}
        <motion.a
          href="tel:18001803002"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 2.8,
            delay: 0.3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ 
            scale: 1.12, 
            boxShadow: "0 0 20px rgba(255, 152, 0, 0.6)" 
          }}
          className="group relative flex items-center justify-center w-14 h-14 bg-[#FF9800] text-white rounded-full shadow-2xl active:scale-95 cursor-pointer"
          title="Call Helpline"
        >
          <span className="absolute right-16 scale-0 group-hover:scale-100 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap transition-all duration-200 origin-right pointer-events-none">
            Call support: 1800-180-3002
          </span>
          <Phone className="w-5 h-5 animate-pulse" />
        </motion.a>

        {/* Mail Button (Blue) */}
        <motion.a
          href="mailto:support@urjacon-solar.com"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 3.5,
            delay: 0.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileHover={{ 
            scale: 1.12, 
            boxShadow: "0 0 20px rgba(14, 165, 233, 0.6)" 
          }}
          className="group relative flex items-center justify-center w-14 h-14 bg-sky-500 text-white rounded-full shadow-2xl active:scale-95 cursor-pointer"
          title="Send Email"
        >
          <span className="absolute right-16 scale-0 group-hover:scale-100 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-md whitespace-nowrap transition-all duration-200 origin-right pointer-events-none">
            Email: support@urjacon-solar.com
          </span>
          <Mail className="w-5 h-5" />
        </motion.a>
      </div>

      {/* Premium Black Solar Pattern Footer */}
      <Footer onNavigate={setCurrentPage} />
      
      {/* Back-office Vendor Dashboard CRM access in corner */}
      <div className="bg-gray-100 text-center py-2 border-t border-gray-200 text-[10px] text-gray-400 font-mono flex justify-center items-center gap-3">
        <span>Empanelled Code: UP-MNRE-2026-904A</span>
        <span>•</span>
        <button
          onClick={() => setCurrentPage('installer-login')}
          className="text-gray-500 hover:text-gray-900 font-bold underline transition-colors uppercase tracking-wider text-[9px] cursor-pointer"
        >
          {isAdmin ? 'Vendor Workspace Active' : 'Vendor Portal Login'}
        </button>
      </div>

    </div>
  );
}
