import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KeyRound, ShieldAlert, CheckCircle2, UserCheck, LogOut, Info, Sparkles } from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import { Lead } from '../types';

interface InstallerPanelProps {
  leads: Lead[];
  onUpdateStatus: (id: string, newStatus: Lead['status']) => void;
  onUpdateNotes: (id: string, newNotes: string) => void;
  onDeleteLead: (id: string) => void;
  onAddManualLead: (lead: Lead) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

export default function InstallerPanel({
  leads,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteLead,
  onAddManualLead,
  isAdmin,
  setIsAdmin,
}: InstallerPanelProps) {
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123' || password === 'admin') {
      setIsAdmin(true);
      setErrorMsg('');
      setPassword('');
    } else {
      setErrorMsg('Invalid authorization code. Use "admin123" for testing.');
    }
  };

  const handleQuickDemo = () => {
    setIsAdmin(true);
    setErrorMsg('');
    setPassword('');
  };

  const handleLogout = () => {
    setIsAdmin(false);
  };

  return (
    <div id="installer-portal" className="space-y-6">
      <AnimatePresence mode="wait">
        {!isAdmin ? (
          /* Case 1: Locked Login Interface */
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden"
          >
            {/* Ambient lights */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

            <div className="text-center mb-8">
              <span className="bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-flex items-center gap-1.5">
                <KeyRound className="h-3.5 w-3.5 animate-pulse" /> AUTHORIZED VENDOR AREA
              </span>
              <h2 className="font-display font-black text-2xl md:text-3xl text-white mt-4 tracking-tight">
                UPNEDA Installer Login Portal
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-lg mx-auto leading-relaxed">
                Log in to synchronize survey appointments, update Net-Metering installation status, view Aadhaar DBT clearances, and manage prospective residential leads.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-950/40 p-6 rounded-2xl border border-slate-850/60">
              {/* Features block */}
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Portal Access Features:</span>
                <ul className="text-xs text-slate-400 space-y-3 pl-1">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-slate-200">Interactive CRM Dashboard:</strong> Review real-time capacity and savings summaries.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-slate-200">Active Lead Tracking:</strong> Filter prospective residential inquiries instantly.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <strong className="text-slate-200">Site Inspection Status:</strong> Record remarks, schedule surveys, and manage billing reveres.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Login Form card */}
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="installer-passcode" className="text-xs font-semibold text-slate-300 block">
                    Security Passcode
                  </label>
                  <input
                    id="installer-passcode"
                    type="password"
                    placeholder="Enter vendor security code"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                  />
                  <span className="text-[10px] text-slate-500 block italic">
                    💡 Test Passcode: <span className="text-amber-400 font-bold font-mono">admin123</span>
                  </span>
                </div>

                {errorMsg && (
                  <div className="p-2.5 bg-red-950/40 border border-red-900/30 rounded-xl text-[11px] text-red-400 flex items-center gap-2">
                    <ShieldAlert className="h-4 w-4 text-red-400 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="space-y-2 pt-2">
                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 py-2.5 rounded-xl font-bold text-xs tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Authorize Session <UserCheck className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleQuickDemo}
                    className="w-full bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 py-2.5 rounded-xl font-bold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Quick Demo Access <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  </button>
                </div>
              </form>
            </div>

            {/* Note alert */}
            <div className="mt-6 flex gap-2 text-[10px] text-slate-500 leading-relaxed max-w-lg mx-auto">
              <Info className="h-4 w-4 text-slate-600 flex-shrink-0 mt-0.5" />
              <span>This system mock authorization is strictly for testing. In production, this verifies with UPNEDA G2B single-sign-on (SSO) APIs to secure customer privacy.</span>
            </div>
          </motion.div>
        ) : (
          /* Case 2: Logged In Workspace */
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Top Logged-in Banner */}
            <div className="bg-slate-900/90 border border-slate-850 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping" />
                <span className="text-xs text-slate-300">
                  Logged in as <strong className="text-amber-400">UPNEDA Certified Installer #5021</strong> (Lucknow Div.)
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-slate-950 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center gap-1.5 transition-all"
              >
                Logout Session <LogOut className="h-3.5 w-3.5 text-slate-500" />
              </button>
            </div>

            {/* Render the core Admin CRM Dashboard */}
            <AdminDashboard
              leads={leads}
              onUpdateStatus={onUpdateStatus}
              onUpdateNotes={onUpdateNotes}
              onDeleteLead={onDeleteLead}
              onAddManualLead={onAddManualLead}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
