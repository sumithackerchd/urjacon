import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, KeyRound, ShieldAlert, CheckCircle2, UserCheck, LogOut, Info, Sparkles, 
  UploadCloud, FileText, CheckCircle, TrendingUp, IndianRupee, Calendar, User, 
  Clock, MessageSquare, AlertCircle, FileSpreadsheet, Eye, ChevronRight
} from 'lucide-react';

export default function CustomerPortal() {
  // Authentication state
  const [mobileNumber, setMobileNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [sessionToken, setSessionToken] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [simulatedOtp, setSimulatedOtp] = useState<string | null>(null);

  // Loaded customer lead data
  const [customerLead, setCustomerLead] = useState<any | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);

  // File uploading states
  const [uploadingDocType, setUploadingDocType] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');
  const [uploadErrorMsg, setUploadErrorMsg] = useState('');

  // Auto-restore session on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('solar_customer_token');
    if (savedToken) {
      setSessionToken(savedToken);
      fetchCustomerProfile(savedToken);
    }
  }, []);

  const fetchCustomerProfile = async (tokenStr: string) => {
    setIsLoadingProfile(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/customer/profile', {
        headers: {
          'Authorization': `Bearer ${tokenStr}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setCustomerLead(data);
      } else {
        // Token expired or invalid
        handleLogout();
        setErrorMsg('Your session has expired. Please log in again.');
      }
    } catch (err) {
      console.error('Error fetching customer profile:', err);
      setErrorMsg('Could not establish connection to server.');
    } finally {
      setIsLoadingProfile(false);
    }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSimulatedOtp(null);
    
    // Clean number formatting
    const cleanedMobile = mobileNumber.replace(/\D/g, '');
    if (cleanedMobile.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    setIsSendingOtp(true);
    try {
      const res = await fetch('/api/customer/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanedMobile })
      });
      const data = await res.json();
      
      if (res.ok) {
        setIsOtpSent(true);
        // Expose simulated OTP for testing convenience
        setSimulatedOtp(data.otp);
      } else {
        setErrorMsg(data.error || 'Failed to request security OTP.');
      }
    } catch (err) {
      setErrorMsg('Server connection timeout. Please check your network.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    const cleanedMobile = mobileNumber.replace(/\D/g, '');
    const cleanedOtp = otpCode.replace(/\D/g, '');

    if (cleanedOtp.length !== 6) {
      setErrorMsg('OTP must be exactly 6 digits.');
      return;
    }

    setIsVerifying(true);
    try {
      const res = await fetch('/api/customer/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanedMobile, otp: cleanedOtp })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('solar_customer_token', data.token);
        setSessionToken(data.token);
        setCustomerLead(data.lead);
        setIsOtpSent(false);
      } else {
        setErrorMsg(data.error || 'Incorrect OTP code. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Verification failed. Server is currently unreachable.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('solar_customer_token');
    setSessionToken('');
    setCustomerLead(null);
    setMobileNumber('');
    setOtpCode('');
    setIsOtpSent(false);
    setSimulatedOtp(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Standard file validation
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setUploadErrorMsg('Unsupported file type. Please upload a JPG, PNG, WEBP, or PDF.');
      return;
    }

    if (file.size > 8 * 1024 * 1024) { // 8MB limit
      setUploadErrorMsg('File is too large. Maximum supported upload size is 8MB.');
      return;
    }

    setUploadingDocType(docType);
    setUploadSuccessMsg('');
    setUploadErrorMsg('');

    // Convert to Base64
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const fileBase64 = reader.result as string;

      try {
        const res = await fetch('/api/customer/upload-document', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${sessionToken}`
          },
          body: JSON.stringify({ documentType: docType, fileBase64 })
        });

        const data = await res.json();
        if (res.ok) {
          setUploadSuccessMsg(`${docType.replace(/([A-Z])/g, ' $1')} uploaded successfully! It is now pending verification.`);
          fetchCustomerProfile(sessionToken); // reload updated profile
        } else {
          setUploadErrorMsg(data.error || 'Failed to upload document.');
        }
      } catch (err) {
        setUploadErrorMsg('Network timeout. Could not upload file.');
      } finally {
        setUploadingDocType(null);
      }
    };

    reader.onerror = () => {
      setUploadErrorMsg('Failed to process file binary contents.');
      setUploadingDocType(null);
    };
  };

  // Timeline computation helper based on lead status
  const getTimelineSteps = () => {
    if (!customerLead) return [];
    
    const currentStatus = customerLead.status || 'New Lead';

    // Timeline stages
    // 1. Application Submitted
    // 2. Document Verification
    // 3. Site Survey
    // 4. Solar Installation
    // 5. Net Meter Installation
    // 6. Subsidy Received

    const steps = [
      {
        id: 1,
        title: 'Application Submitted',
        description: 'Your solar inquiry was registered successfully in Urjacon ERP.',
        isCompleted: true,
        date: customerLead.dateCreated ? new Date(customerLead.dateCreated).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Completed'
      },
      {
        id: 2,
        title: 'Document Verification',
        description: 'Aadhaar Card, Electricity Bill, and photos verified by administrative staff.',
        isCompleted: currentStatus !== 'New Lead',
        date: currentStatus !== 'New Lead' ? 'Verified' : 'Pending Review'
      },
      {
        id: 3,
        title: 'Site Survey & Engineering',
        description: 'Feasibility survey to verify shade-free shadow area and structures.',
        isCompleted: ['Survey Completed', 'Installation Pending', 'Installed', 'Net Meter Installation', 'Subsidy Received'].includes(currentStatus),
        date: ['Survey Completed', 'Installation Pending', 'Installed', 'Net Meter Installation', 'Subsidy Received'].includes(currentStatus) ? 'Survey Completed' : 'Awaiting Schedule'
      },
      {
        id: 4,
        title: 'Solar Panel Installation',
        description: 'Physical solar array and smart inverter mounted on your roof.',
        isCompleted: ['Installed', 'Net Meter Installation', 'Subsidy Received'].includes(currentStatus),
        date: ['Installed', 'Net Meter Installation', 'Subsidy Received'].includes(currentStatus) ? 'Installed' : 'Pending Survey'
      },
      {
        id: 5,
        title: 'Net Meter Commissioning',
        description: 'Discom replacement of consumer meter to solar dual-direction billing meter.',
        isCompleted: ['Net Meter Installation', 'Subsidy Received'].includes(currentStatus),
        date: ['Net Meter Installation', 'Subsidy Received'].includes(currentStatus) ? 'Meter Active' : 'Awaiting Install'
      },
      {
        id: 6,
        title: 'Subsidy Disbursal',
        description: 'Central PM Suryaghar & state DBT direct cash subsidy released into bank account.',
        isCompleted: currentStatus === 'Subsidy Received',
        date: currentStatus === 'Subsidy Received' ? 'Disbursed' : 'Awaiting Net-meter'
      }
    ];

    return steps;
  };

  const timelineSteps = getTimelineSteps();
  const activeTimelineIndex = timelineSteps.reduce((acc, step, idx) => step.isCompleted ? idx : acc, 0);

  // Mock Simulated WhatsApp message logger
  const getWhatsAppHistory = () => {
    if (!customerLead) return [];
    
    const list = [
      {
        id: 1,
        time: 'Just Now',
        type: 'WhatsApp Outbound Alert',
        body: `Dear ${customerLead.name}, welcome to Urjacon Solar! Your unique Application Tracking ID is ${customerLead.applicationId}. Track progress online anytime.`,
        icon: '📱'
      }
    ];

    if (customerLead.status !== 'New Lead') {
      list.push({
        id: 2,
        time: 'Earlier',
        type: 'Status Change Update',
        body: `Dear ${customerLead.name}, your solar feasibility application has transitioned to [${customerLead.status}]. Staff reviewers are progressing your file.`,
        icon: '🚀'
      });
    }

    if (customerLead.assignedInstallerName) {
      list.push({
        id: 3,
        time: 'Earlier',
        type: 'Installer Assignment Alert',
        body: `Urjacon Update: Engineer ${customerLead.assignedInstallerName} has been assigned as your dedicated installer. Contact: ${customerLead.assignedInstallerId || 'support@urjacon-solar.com'}.`,
        icon: '🛠️'
      });
    }

    return list.reverse();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      
      <AnimatePresence mode="wait">
        
        {/* Case A: Customer Login Gateway */}
        {!sessionToken ? (
          <motion.div
            key="customer-login-gateway"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-md mx-auto"
          >
            <div className="text-center mb-8">
              <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[10px] sm:text-xs px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-flex items-center gap-1.5 shadow-sm">
                <KeyRound className="h-4 w-4 text-amber-500" /> Customer Security Portal
              </span>
              <h2 className="font-display font-black text-2.5xl sm:text-3.5xl text-slate-900 mt-4 tracking-tight leading-none">
                Track Solar Application
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-2 max-w-sm mx-auto leading-relaxed font-semibold">
                Enter your registered mobile number below to access project milestones, financial tracking, and file uploads.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl text-left space-y-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 to-amber-500" />
              
              {/* Error HUD */}
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <ShieldAlert className="h-4.5 w-4.5 shrink-0 text-red-500" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Step 1: Request OTP Form */}
              {!isOtpSent ? (
                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 block uppercase font-mono tracking-wider">
                      Registered Mobile Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3.5 text-slate-400 h-4.5 w-4.5" />
                      <input
                        type="tel"
                        required
                        placeholder="Enter 10-digit number"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        disabled={isSendingOtp}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white transition-colors"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 block font-semibold">
                      Must match mobile number provided during project inquiry registration.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSendingOtp}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                  >
                    {isSendingOtp ? (
                      <>
                        <Clock className="h-4 w-4 animate-spin" />
                        Generating OTP...
                      </>
                    ) : (
                      <>
                        Request OTP Pin
                        <ChevronRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Step 2: Verify OTP Form */
                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  {/* Simulated cellular OTP alert for easy assessment */}
                  {simulatedOtp && (
                    <div className="p-4 bg-amber-50 border border-amber-200/50 rounded-2xl text-slate-800 text-xs leading-relaxed space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-amber-800">
                        <Sparkles className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
                        Simulated SMS Alert
                      </div>
                      <p>
                        We sent a simulated message to <span className="font-bold font-mono">+91 {mobileNumber}</span> with verification code:
                      </p>
                      <div className="text-center py-2 bg-white rounded-xl border border-amber-100 font-mono text-xl font-extrabold tracking-widest text-amber-600 selection:bg-amber-100">
                        {simulatedOtp}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-normal">
                        *In production mode, this request delivers real cellular push texts to customer's SMS Inbox and WhatsApp app logs.
                      </p>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-500 block uppercase font-mono tracking-wider">
                      6-Digit Security Code
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-3.5 top-3.5 text-slate-400 h-4.5 w-4.5" />
                      <input
                        type="text"
                        maxLength={6}
                        required
                        placeholder="Enter 6-digit code"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        disabled={isVerifying}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-xs text-slate-800 focus:outline-none focus:border-amber-500 focus:bg-white tracking-widest font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsOtpSent(false)}
                      className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-2xl text-xs uppercase tracking-wider transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isVerifying}
                      className="w-2/3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      {isVerifying ? 'Verifying PIN...' : 'Verify & Track'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        ) : (
          
          /* Case B: Customer Dashboard Profile */
          <motion.div
            key="customer-dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-5xl mx-auto space-y-8 text-left"
          >
            {/* HUD Header Bar */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400" />
              
              <div className="flex items-start gap-4">
                <span className="p-4 bg-amber-100 text-amber-700 rounded-2xl inline-block shadow-sm">
                  <User className="h-7 w-7" />
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-display font-black text-2xl text-slate-900 leading-none">
                      {customerLead?.name || 'Customer Profile'}
                    </h1>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase">
                      Solar Consumer
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                    Registered Mobile: <span className="text-slate-800 font-mono font-bold">+91 {customerLead?.phone}</span>
                  </p>
                </div>
              </div>

              {/* Status and Action Panel */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="text-left md:text-right space-y-0.5">
                  <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase tracking-wider">
                    Application ID
                  </span>
                  <span className="text-sm font-mono font-extrabold text-slate-900 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 inline-block">
                    {customerLead?.applicationId || 'UPSOLAR202600000'}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold p-3 rounded-2xl text-xs transition-colors cursor-pointer flex items-center gap-2 shadow-sm border border-slate-200"
                  title="Logout Tracker Panel"
                >
                  <LogOut className="h-4.5 w-4.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            </div>

            {/* Grid Area: Project info + Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Column 1: ERP Milestones Timeline (Span 2) */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Milestone Stepper Card */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div className="space-y-1">
                      <h2 className="font-display font-black text-lg text-slate-900 flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-amber-500" /> Project Milestones
                      </h2>
                      <p className="text-xs text-slate-400 font-semibold">
                        Real-time verification tracker of your PM Suryaghar rooftop solar application
                      </p>
                    </div>
                    <span className="bg-amber-100 border border-amber-200 text-amber-800 text-[10px] font-bold px-2.5 py-1.5 rounded-xl">
                      Live status: {customerLead?.status || 'New Lead'}
                    </span>
                  </div>

                  {/* Horizontal visual progress meter for mobile/desktop overview */}
                  <div className="relative w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-4">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-500"
                      style={{ width: `${(activeTimelineIndex / (timelineSteps.length - 1)) * 100}%` }}
                    />
                  </div>

                  {/* Vertical Timeline Stepper */}
                  <div className="space-y-6 mt-8 relative pl-4 md:pl-6 border-l border-slate-200 ml-4 md:ml-6">
                    {timelineSteps.map((step, idx) => (
                      <div key={step.id} className="relative">
                        {/* Bullet Icon */}
                        <span className={`absolute -left-[31px] md:-left-[39px] top-0.5 p-1 md:p-1.5 rounded-full border-4 border-white shadow-md transition-all ${
                          step.isCompleted 
                            ? 'bg-amber-500 text-slate-950 scale-110' 
                            : 'bg-slate-200 text-slate-400 scale-100'
                        }`}>
                          <CheckCircle2 className="h-3.5 w-3.5 md:h-4 w-4 stroke-[3]" />
                        </span>

                        {/* Content Block */}
                        <div className="pl-2 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <h3 className={`text-xs md:text-sm font-black transition-colors ${
                              step.isCompleted ? 'text-slate-900' : 'text-slate-400'
                            }`}>
                              {step.title}
                            </h3>
                            <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                              step.isCompleted 
                                ? 'bg-amber-50 text-amber-800 border border-amber-100' 
                                : 'bg-slate-100 text-slate-400'
                            }`}>
                              {step.date}
                            </span>
                          </div>
                          <p className={`text-xs leading-normal transition-colors ${
                            step.isCompleted ? 'text-slate-500 font-semibold' : 'text-slate-400'
                          }`}>
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Secure Document Vault Panel */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md space-y-6">
                  <div className="border-b border-slate-100 pb-4 space-y-1">
                    <h2 className="font-display font-black text-lg text-slate-900 flex items-center gap-2">
                      <UploadCloud className="h-5 w-5 text-amber-500" /> Secure Document Vault
                    </h2>
                    <p className="text-xs text-slate-400 font-semibold">
                      Please upload clear high-resolution scanned copies or snapshots of mandatory files below for Discom & subsidy approvals.
                    </p>
                  </div>

                  {/* Vault Feedback Message overlays */}
                  {uploadSuccessMsg && (
                    <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm">
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      <span>{uploadSuccessMsg}</span>
                    </div>
                  )}

                  {uploadErrorMsg && (
                    <div className="p-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <span>{uploadErrorMsg}</span>
                    </div>
                  )}

                  {/* Document Card Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'aadhaarCard', name: 'Aadhaar Card Proof', desc: 'Identity verification' },
                      { key: 'electricityBill', name: 'Electricity Bill', desc: 'Discom sanction load verification' },
                      { key: 'housePhoto', name: 'House Photo Frontage', desc: 'Site layout proof' },
                      { key: 'roofPhoto', name: 'Roof Space Layout', desc: 'Shade-free feasibility check' }
                    ].map((doc) => {
                      const docStatus = customerLead?.documents?.[doc.key]?.status || 'Pending Upload';
                      const docNotes = customerLead?.documents?.[doc.key]?.notes || '';
                      const docUrl = customerLead?.documents?.[doc.key]?.url || '';

                      return (
                        <div 
                          key={doc.key} 
                          className="p-5 border border-slate-200 rounded-2xl bg-slate-50 flex flex-col justify-between gap-4 relative overflow-hidden"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="p-2 bg-white border border-slate-200 rounded-lg inline-block shadow-sm">
                                <FileText className="h-4.5 w-4.5 text-slate-600" />
                              </span>
                              
                              {/* Status Pill */}
                              <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${
                                docStatus === 'Verified' 
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                  : docStatus === 'Rejected' 
                                    ? 'bg-red-100 text-red-800 border border-red-200'
                                    : docStatus === 'Pending' 
                                      ? 'bg-blue-100 text-blue-800 border border-blue-200' 
                                      : 'bg-slate-200 text-slate-500 border border-slate-300'
                              }`}>
                                {docStatus}
                              </span>
                            </div>

                            <h4 className="text-xs font-black text-slate-900 mt-2">{doc.name}</h4>
                            <p className="text-[11px] text-slate-400 font-semibold">{doc.desc}</p>
                            
                            {/* Notes Display */}
                            {docNotes && (
                              <p className={`text-[10px] p-2 rounded-lg border leading-tight ${
                                docStatus === 'Rejected'
                                  ? 'bg-red-50 text-red-600 border-red-100'
                                  : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}>
                                <strong>Staff note:</strong> {docNotes}
                              </p>
                            )}
                          </div>

                          {/* Upload Actions & Preview */}
                          <div className="space-y-2 mt-2 pt-2 border-t border-slate-200/50">
                            {/* Render base64 image preview if uploaded */}
                            {docUrl && (
                              <div className="relative aspect-[3/2] w-full rounded-xl border border-slate-200 overflow-hidden bg-white flex items-center justify-center">
                                {docUrl.startsWith('data:image') ? (
                                  <img 
                                    src={docUrl} 
                                    alt={doc.name} 
                                    className="object-cover w-full h-full"
                                    referrerPolicy="no-referrer"
                                  />
                                ) : (
                                  <div className="text-center p-3 text-slate-500 space-y-1">
                                    <FileSpreadsheet className="h-8 w-8 mx-auto text-slate-400" />
                                    <span className="text-[10px] block font-mono font-bold truncate">PDF Document</span>
                                  </div>
                                )}
                                <div className="absolute inset-0 bg-slate-900/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                                  <a 
                                    href={docUrl} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="bg-white text-slate-900 px-3 py-1.5 rounded-lg text-[10px] font-black flex items-center gap-1 shadow-md hover:scale-105 transition-transform"
                                  >
                                    <Eye className="h-3 w-3" /> View Large
                                  </a>
                                </div>
                              </div>
                            )}

                            {/* Upload Target Input button */}
                            {docStatus !== 'Verified' && (
                              <label className="block">
                                <span className={`w-full text-center py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider block border transition-colors duration-150 cursor-pointer ${
                                  uploadingDocType === doc.key 
                                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' 
                                    : 'bg-white border-slate-200 hover:border-amber-500 text-slate-700 hover:bg-amber-50/20'
                                }`}>
                                  {uploadingDocType === doc.key 
                                    ? 'Uploading File...' 
                                    : docUrl 
                                      ? 'Re-upload Document' 
                                      : 'Choose File (JPG/PNG/PDF)'
                                  }
                                </span>
                                <input
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp,application/pdf"
                                  className="hidden"
                                  disabled={uploadingDocType !== null}
                                  onChange={(e) => handleFileUpload(e, doc.key)}
                                />
                              </label>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Column 2: Financial Ledger, Engineering HUD, WhatsApp Logger */}
              <div className="space-y-8">
                
                {/* HUD Panel: Project Size & Engineering Metadata */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
                  <h3 className="font-display font-black text-sm text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    System Configuration
                  </h3>

                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 font-mono uppercase">
                        Plant Capacity
                      </span>
                      <span className="text-xs font-extrabold text-slate-800 bg-amber-50 border border-amber-100 rounded px-2 py-0.5">
                        {customerLead?.plantCapacityKw || 3} kW
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 font-mono uppercase">
                        Rooftop Area
                      </span>
                      <span className="text-xs font-extrabold text-slate-800">
                        {customerLead?.roofAreaSqFt || (customerLead?.plantCapacityKw || 3) * 100} sq.ft
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-400 font-mono uppercase">
                        PM Subsidy Class
                      </span>
                      <span className="text-xs font-black text-emerald-600 uppercase">
                        {customerLead?.subsidyStatus || 'PM Suryaghar Approved'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="text-[11px] font-bold text-slate-400 font-mono uppercase">
                        Dedicated Installer
                      </span>
                      <span className="text-xs font-extrabold text-slate-800">
                        {customerLead?.assignedInstallerName || 'Allocating Engineer'}
                      </span>
                    </div>

                    {customerLead?.assignedInstallerName && (
                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold text-slate-400 block font-mono">
                          CONTACT DETAILS
                        </span>
                        <p className="text-[11px] text-slate-800 font-bold truncate">
                          {customerLead?.assignedInstallerId || 'installer@urjacon-solar.com'}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Financial Ledger Board */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
                  <h3 className="font-display font-black text-sm text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Financial Ledger
                  </h3>

                  <div className="space-y-4">
                    {/* Total Cost card */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">
                          Total Quoted Price
                        </span>
                        <div className="text-lg font-mono font-extrabold text-slate-900 flex items-center gap-0.5">
                          <IndianRupee className="h-4.5 w-4.5 stroke-[2.5]" />
                          {customerLead?.paymentTotalCost ? customerLead.paymentTotalCost.toLocaleString('en-IN') : ((customerLead?.plantCapacityKw || 3) * 55000).toLocaleString('en-IN')}
                        </div>
                      </div>
                      <span className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600">
                        <IndianRupee className="h-5 w-5" />
                      </span>
                    </div>

                    {/* Paid vs Outstanding split */}
                    <div className="grid grid-cols-2 gap-3">
                      
                      <div className="p-3.5 border border-emerald-100 bg-emerald-50/30 rounded-xl space-y-1">
                        <span className="text-[9px] font-mono font-bold text-emerald-600 block uppercase">
                          Advance Paid
                        </span>
                        <div className="text-xs font-mono font-extrabold text-emerald-800 flex items-center gap-0.5">
                          ₹{customerLead?.paymentAdvancePaid ? customerLead.paymentAdvancePaid.toLocaleString('en-IN') : '0'}
                        </div>
                      </div>

                      <div className="p-3.5 border border-slate-200 bg-slate-50 rounded-xl space-y-1">
                        <span className="text-[9px] font-mono font-bold text-slate-500 block uppercase">
                          Remaining Due
                        </span>
                        <div className="text-xs font-mono font-extrabold text-slate-800 flex items-center gap-0.5">
                          ₹{customerLead?.paymentRemainingAmount ? customerLead.paymentRemainingAmount.toLocaleString('en-IN') : '0'}
                        </div>
                      </div>

                    </div>

                    {/* Payment status row */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-bold text-slate-400 font-mono uppercase">
                        Clearance Status
                      </span>
                      <span className={`text-[10px] font-extrabold px-3 py-1 rounded-full uppercase border ${
                        customerLead?.paymentStatus === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                          : customerLead?.paymentStatus === 'Partial'
                            ? 'bg-blue-100 text-blue-800 border-blue-200'
                            : 'bg-amber-100 text-amber-800 border-amber-200'
                      }`}>
                        {customerLead?.paymentStatus || 'Pending'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Simulated WhatsApp notification panel */}
                <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-md space-y-4">
                  <div className="border-b border-slate-100 pb-2 flex items-center justify-between">
                    <h3 className="font-display font-black text-sm text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="h-4.5 w-4.5 text-emerald-500" /> WhatsApp Logs
                    </h3>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  </div>

                  <p className="text-[10px] text-slate-400 leading-normal font-semibold">
                    Simulated feed of push cellular messages dispatched from Urjacon CRM to customer:
                  </p>

                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {getWhatsAppHistory().map((msg: any) => (
                      <div 
                        key={msg.id} 
                        className="p-3 bg-emerald-50/40 border border-emerald-100/50 rounded-2xl space-y-1.5 relative"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-black text-emerald-800 uppercase flex items-center gap-1">
                            <span>{msg.icon}</span> {msg.type}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono">{msg.time}</span>
                        </div>
                        <p className="text-[10px] text-slate-700 leading-normal font-semibold">
                          {msg.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
