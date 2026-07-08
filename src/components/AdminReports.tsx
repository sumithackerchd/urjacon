import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  TrendingUp, IndianRupee, Users, CheckCircle, Clock, 
  AlertCircle, ChevronRight, Activity, Calendar
} from 'lucide-react';

interface ReportsDashboardProps {
  token: string;
}

export default function ReportsDashboard({ token }: ReportsDashboardProps) {
  const [reportData, setReportData] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchReportData();
  }, [token]);

  const fetchReportData = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/reports/summary', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setReportData(data);
      } else {
        const errData = await res.json();
        setErrorMsg(errData.error || 'Failed to fetch analytical summaries.');
      }
    } catch (err) {
      console.error('Error loading analytics report summary:', err);
      setErrorMsg('Could not establish connection to the reporting server.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-12 text-center bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-sm space-y-3">
        <Activity className="h-8 w-8 text-amber-500 animate-spin mx-auto" />
        <p className="text-xs text-slate-500 dark:text-slate-400 font-mono italic">
          Compiling daily ledgers and parsing MongoDB Atlas telemetry...
        </p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="p-8 text-center bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30 rounded-3xl flex flex-col items-center justify-center gap-2">
        <AlertCircle className="h-10 w-10 text-red-500" />
        <h4 className="font-display font-black text-sm">Analytics Compile Failed</h4>
        <p className="text-xs max-w-sm">{errorMsg}</p>
        <button 
          onClick={fetchReportData}
          className="mt-2 bg-red-100 hover:bg-red-200 text-red-800 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors"
        >
          Retry Compilation
        </button>
      </div>
    );
  }

  const financials = reportData?.financials || { totalRevenue: 0, totalCollected: 0, totalOutstanding: 0, completedCount: 0 };

  return (
    <div className="space-y-8 text-left">
      
      {/* 1. Header and Refresh Trigger */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
        <div>
          <span className="bg-amber-100 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-[#FFD21F] text-xs px-3 py-1.5 rounded-full font-black uppercase tracking-widest inline-flex items-center gap-1.5 shadow-sm">
            <TrendingUp className="h-4 w-4" /> Live ERP Auditing Summary
          </span>
          <h2 className="font-display font-black text-2.5xl md:text-3.5xl text-slate-900 dark:text-white mt-3 tracking-tight leading-none">
            Analytical Reports & Financial Ledger
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mt-1.5 font-semibold">
            Track daily lead intakes, regional sales revenues, empanelled dealer performance, and installer conversion velocities.
          </p>
        </div>

        <button 
          onClick={fetchReportData}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer"
        >
          Refresh Live Metrics
        </button>
      </div>

      {/* 2. Financial HUD KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        {/* Total revenue */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Total System Value</span>
            <div className="text-xl md:text-2xl font-mono font-black text-slate-900 dark:text-white flex items-center gap-0.5">
              <IndianRupee className="h-4.5 w-4.5" />
              {financials.totalRevenue.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Aggregated sales quotation value</span>
          </div>
          <span className="p-3 bg-amber-50 dark:bg-amber-500/10 text-amber-500 rounded-2xl">
            <IndianRupee className="h-6 w-6" />
          </span>
        </div>

        {/* Total collected */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-emerald-500 block uppercase">Advance Collected</span>
            <div className="text-xl md:text-2xl font-mono font-black text-emerald-600 dark:text-[#00C853] flex items-center gap-0.5">
              <IndianRupee className="h-4.5 w-4.5" />
              {financials.totalCollected.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Clearances & deposits received</span>
          </div>
          <span className="p-3 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 rounded-2xl">
            <CheckCircle className="h-6 w-6" />
          </span>
        </div>

        {/* Total outstanding */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-rose-500 block uppercase">Outstanding Balance</span>
            <div className="text-xl md:text-2xl font-mono font-black text-rose-600 dark:text-rose-400 flex items-center gap-0.5">
              <IndianRupee className="h-4.5 w-4.5" />
              {financials.totalOutstanding.toLocaleString('en-IN')}
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Subsidy balance & receivables</span>
          </div>
          <span className="p-3 bg-rose-50 dark:bg-rose-500/10 text-rose-500 rounded-2xl">
            <Clock className="h-6 w-6" />
          </span>
        </div>

        {/* Completed installs */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-mono font-bold text-indigo-500 block uppercase">Completed Projects</span>
            <div className="text-xl md:text-2xl font-mono font-black text-indigo-600 dark:text-indigo-400">
              {financials.completedCount} Installs
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Active solar dual-meters</span>
          </div>
          <span className="p-3 bg-indigo-50 dark:bg-indigo-500/10 text-indigo-500 rounded-2xl">
            <Users className="h-6 w-6" />
          </span>
        </div>

      </div>

      {/* 3. Recharts Section: Daily Intake and Monthly Sales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Daily Leads Intake Chart */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-black font-display text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="h-4.5 w-4.5 text-amber-500" /> Daily Lead Intake (Last 30 Days)
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold leading-normal">
              Shows registration load frequencies of solar prospects registered in the ERP database.
            </p>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={reportData?.dailyLeads || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FDB813" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#FDB813" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" className="hidden dark:block" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 9 }} stroke="#94a3b8" allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    border: 'none', 
                    borderRadius: '8px', 
                    fontSize: '11px',
                    color: '#fff' 
                  }} 
                />
                <Area type="monotone" dataKey="count" name="Registered Leads" stroke="#FDB813" strokeWidth={2.5} fillOpacity={1} fill="url(#colorLeads)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Sales Velocity Chart */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-black font-display text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <TrendingUp className="h-4.5 w-4.5 text-emerald-500" /> Monthly Sales Velocity (₹ Cost)
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold leading-normal">
              Aggregates cumulative contract booking metrics month-by-month over the calendar year.
            </p>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={reportData?.monthlySales || []} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" className="dark:hidden" />
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" className="hidden dark:block" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 9 }} stroke="#94a3b8" />
                <Tooltip 
                  formatter={(value: any) => [`₹${value.toLocaleString('en-IN')}`, 'Sales Revenue']}
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    border: 'none', 
                    borderRadius: '8px', 
                    fontSize: '11px',
                    color: '#fff' 
                  }} 
                />
                <Bar dataKey="revenue" name="Contract Cost Value" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* 4. Partner and Installer Performance analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Vendor Dealer Performance List */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
              Empanelled Vendor Performance
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold leading-normal">
              Audits customer booking volumes, installation completions, and gross booked revenue value across registered agency dealers.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-100 dark:border-slate-850 rounded-2xl bg-slate-50 dark:bg-slate-900/40">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  <th className="p-3">Vendor / Dealer Name</th>
                  <th className="p-3 text-center">Inquiries</th>
                  <th className="p-3 text-center">Installs</th>
                  <th className="p-3 text-right">Gross Bookings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(reportData?.vendorPerformance || []).length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400 font-mono italic">
                      No active vendor performance logging recorded yet.
                    </td>
                  </tr>
                ) : (
                  reportData.vendorPerformance.map((v: any, i: number) => (
                    <tr key={i} className="hover:bg-slate-100/40 dark:hover:bg-slate-900/60 font-semibold">
                      <td className="p-3 text-slate-800 dark:text-slate-200 font-bold">{v.vendor}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-300 font-mono">{v.totalLeads}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-300 font-mono">
                        <span className="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-[#00C853] px-2 py-0.5 rounded border border-emerald-100 dark:border-emerald-500/20">
                          {v.completed} Completed
                        </span>
                      </td>
                      <td className="p-3 text-right font-mono text-slate-900 dark:text-white font-black">
                        ₹{v.revenue.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Installer Execution Velocity */}
        <div className="bg-white dark:bg-slate-950 p-6 rounded-3xl border border-slate-200 dark:border-slate-850 shadow-md space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-sm font-black font-display text-slate-900 dark:text-white uppercase tracking-wider">
              Certified Field Installer Velocity
            </h3>
            <p className="text-[11px] text-slate-400 font-semibold leading-normal">
              Measures field installation speeds, active physical completions, and pending backlogs for engineering staff.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-100 dark:border-slate-850 rounded-2xl bg-slate-50 dark:bg-slate-900/40">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                  <th className="p-3">Installer Engineer</th>
                  <th className="p-3 text-center">Allocated Jobs</th>
                  <th className="p-3 text-center">Completions</th>
                  <th className="p-3 text-center">Active Backlog</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {(reportData?.installerPerformance || []).length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-6 text-center text-slate-400 font-mono italic">
                      No physical installer performance telemetry recorded.
                    </td>
                  </tr>
                ) : (
                  reportData.installerPerformance.map((inst: any, i: number) => (
                    <tr key={i} className="hover:bg-slate-100/40 dark:hover:bg-slate-900/60 font-semibold">
                      <td className="p-3 text-slate-800 dark:text-slate-200 font-bold">{inst.installer}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-300 font-mono">{inst.totalJobs}</td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-300 font-mono">
                        <span className="bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-500/20 font-bold">
                          {inst.completed} Completed
                        </span>
                      </td>
                      <td className="p-3 text-center text-slate-600 dark:text-slate-300 font-mono">
                        <span className="bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-[#FFD21F] px-2 py-0.5 rounded border border-amber-100 dark:border-amber-500/20 font-bold">
                          {inst.pending} Pending
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
