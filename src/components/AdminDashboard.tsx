import React, { useState } from 'react';
import { Lead } from '../types';
import { UP_DISTRICTS, DISCOMS } from '../data/solarData';
import { Search, Database, Calendar, Trash2, Eye, FileSpreadsheet, PlusCircle, TrendingUp, DollarSign, Award, Clock, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface AdminDashboardProps {
  leads: Lead[];
  onUpdateStatus: (id: string, newStatus: Lead['status']) => void;
  onUpdateNotes: (id: string, newNotes: string) => void;
  onDeleteLead: (id: string) => void;
  onAddManualLead: (lead: Lead) => void;
}

export default function AdminDashboard({
  leads,
  onUpdateStatus,
  onUpdateNotes,
  onDeleteLead,
  onAddManualLead
}: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [editingNotes, setEditingNotes] = useState('');

  // Manual entry state
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualDistrict, setManualDistrict] = useState('Lucknow');
  const [manualCapacity, setManualCapacity] = useState(3);

  // Stats calculations
  const totalLeads = leads.length;
  const activeSurveys = leads.filter(l => l.status === 'Survey Scheduled').length;
  const installedLeads = leads.filter(l => l.status === 'Installed').length;
  const totalKwRequested = leads.reduce((sum, curr) => sum + curr.plantCapacityKw, 0);
  const totalStateSubsidyUnlocks = leads.reduce((sum, curr) => {
    // UP max is 30,000 (15,000 per kW, max 2kW)
    const stateSub = Math.min(30000, curr.plantCapacityKw * 15000);
    return sum + stateSub;
  }, 0);

  // Filtered Leads
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      lead.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.discom.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleSelectLead = (lead: Lead) => {
    setSelectedLead(lead);
    setEditingNotes(lead.notes || '');
  };

  const handleSaveNotes = () => {
    if (selectedLead) {
      onUpdateNotes(selectedLead.id, editingNotes);
      setSelectedLead({ ...selectedLead, notes: editingNotes });
      alert('Remarks updated successfully!');
    }
  };

  const handleAddManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualPhone) {
      alert('Please fill out Name and Phone number');
      return;
    }

    const uniqueId = 'survey-' + Math.floor(Math.random() * 90000 + 10000);
    const selectedDistObj = UP_DISTRICTS.find(d => d.name === manualDistrict);
    const calculatedDiscom = selectedDistObj ? selectedDistObj.discom : 'MVVNL';

    const newLead: Lead = {
      id: uniqueId,
      name: manualName,
      phone: manualPhone,
      email: 'office-entry@urja-up.com',
      district: manualDistrict,
      discom: calculatedDiscom,
      plantCapacityKw: manualCapacity,
      monthlyBill: manualCapacity * 1200, // rough estimate
      roofAreaSqFt: manualCapacity * 100, // rough estimate
      status: 'New',
      dateCreated: new Date().toISOString(),
      notes: 'Manually logged from Office Admin Panel.'
    };

    onAddManualLead(newLead);
    setShowManualForm(false);
    setManualName('');
    setManualPhone('');
    alert('Lead manually logged successfully!');
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden text-slate-100">
      
      {/* Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <span className="bg-blue-400/10 border border-blue-400/20 text-blue-400 text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5" /> Solar Installer CRM Dashboard
          </span>
          <h2 className="font-display font-bold text-2xl md:text-3xl text-white mt-3 tracking-tight">
            Customer Inquiries & Site Surveys
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Manage, verify, and update prospective solar plant surveys logged across Uttar Pradesh.
          </p>
        </div>

        <button
          onClick={() => setShowManualForm(!showManualForm)}
          className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all shadow-md flex items-center gap-1.5 self-stretch md:self-auto"
        >
          <PlusCircle className="h-4 w-4" /> Log Manual Customer
        </button>
      </div>

      {/* Stats Widgets */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850">
          <div className="flex justify-between items-center text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Inquiries</span>
            <Clock className="h-4 w-4 text-slate-400" />
          </div>
          <span className="text-2xl font-extrabold text-white font-mono">{totalLeads}</span>
          <div className="text-[10px] text-slate-500 mt-1">From dynamic portal inputs</div>
        </div>

        <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850">
          <div className="flex justify-between items-center text-slate-500 mb-2">
            <span className="text-xs font-semibold">Active Surveys</span>
            <Calendar className="h-4 w-4 text-purple-400" />
          </div>
          <span className="text-2xl font-extrabold text-purple-400 font-mono">{activeSurveys}</span>
          <div className="text-[10px] text-purple-500 mt-1">Inspections scheduled</div>
        </div>

        <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850">
          <div className="flex justify-between items-center text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Load Req.</span>
            <TrendingUp className="h-4 w-4 text-amber-500" />
          </div>
          <span className="text-2xl font-extrabold text-amber-500 font-mono">{totalKwRequested} <span className="text-xs font-bold font-sans">kW</span></span>
          <div className="text-[10px] text-amber-500 mt-1">Cumulated solar plant sizes</div>
        </div>

        <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850">
          <div className="flex justify-between items-center text-slate-500 mb-2">
            <span className="text-xs font-semibold">State Subsidies</span>
            <Award className="h-4 w-4 text-green-400" />
          </div>
          <span className="text-2xl font-extrabold text-green-400 font-mono">₹{totalStateSubsidyUnlocks.toLocaleString('en-IN')}</span>
          <div className="text-[10px] text-green-500/80 mt-1">Total UP state aid unlocked</div>
        </div>
      </div>

      {/* Manual Entry Form */}
      {showManualForm && (
        <form onSubmit={handleAddManualSubmit} className="bg-slate-950 border border-slate-800 p-5 rounded-2xl mb-8 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 text-amber-400">
            <PlusCircle className="h-4 w-4" /> Enter New Walk-in Solar Customer
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label htmlFor="manualName" className="text-xs text-slate-400">Full Name</label>
              <input
                id="manualName"
                type="text"
                required
                placeholder="Ramesh Kumar"
                value={manualName}
                onChange={e => setManualName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="manualPhone" className="text-xs text-slate-400">Mobile Number</label>
              <input
                id="manualPhone"
                type="tel"
                required
                placeholder="10 digit mobile"
                value={manualPhone}
                onChange={e => setManualPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="manualDistrict-select" className="text-xs text-slate-400">UP District</label>
              <select
                id="manualDistrict-select"
                value={manualDistrict}
                onChange={e => setManualDistrict(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
              >
                {UP_DISTRICTS.map(d => (
                  <option key={d.name} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="manualCapacity-select" className="text-xs text-slate-400">Capacity (kW)</label>
              <select
                id="manualCapacity-select"
                value={manualCapacity}
                onChange={e => setManualCapacity(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
              >
                <option value={1}>1 kW</option>
                <option value={2}>2 kW</option>
                <option value={3}>3 kW</option>
                <option value={5}>5 kW</option>
                <option value={10}>10 kW</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowManualForm(false)}
              className="px-3 py-1.5 bg-slate-900 text-slate-400 rounded-lg text-xs hover:text-slate-200 border border-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-amber-500 text-slate-950 rounded-lg text-xs font-bold"
            >
              Register & Save
            </button>
          </div>
        </form>
      )}

      {/* Main List & Details Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Table Container */}
        <div className="xl:col-span-8 space-y-4">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search by name, phone, district, or DISCOM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="New">New Inquiries</option>
              <option value="Contacted">Contacted</option>
              <option value="Survey Scheduled">Survey Scheduled</option>
              <option value="Installed">Installed</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-[10px] font-mono text-slate-500 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="px-4 py-3">Customer Info</th>
                  <th className="px-4 py-3">Location & Utility</th>
                  <th className="px-4 py-3 text-center">Plant Cap.</th>
                  <th className="px-4 py-3 text-center">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                      No matching inquiry records found.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => {
                    const stateSub = Math.min(30000, lead.plantCapacityKw * 15000);
                    return (
                      <tr key={lead.id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="px-4 py-3.5">
                          <div className="font-semibold text-slate-200">{lead.name}</div>
                          <div className="text-slate-500 font-mono text-[10px] mt-0.5">+91 {lead.phone}</div>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="text-slate-200">{lead.district}</div>
                          <div className="text-slate-500 font-mono text-[10px] mt-0.5">{lead.discom}</div>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <span className="bg-amber-500/10 text-amber-400 font-mono font-bold px-2 py-0.5 rounded border border-amber-500/10">
                            {lead.plantCapacityKw} kW
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            lead.status === 'New' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                            lead.status === 'Contacted' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                            lead.status === 'Survey Scheduled' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                            lead.status === 'Installed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                            'bg-slate-800 text-slate-400'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right space-x-1.5">
                          <button
                            onClick={() => handleSelectLead(lead)}
                            className="p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded hover:text-white transition-colors"
                            title="Inspect Details"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteLead(lead.id)}
                            className="p-1.5 bg-red-950/20 border border-red-900/30 text-red-400 rounded hover:bg-red-950/40 hover:text-red-300 transition-colors"
                            title="Delete Record"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Details Inspector Panel */}
        <div className="xl:col-span-4">
          {selectedLead ? (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4 animate-fade-in sticky top-20">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase">Inspection Details</span>
                  <h3 className="font-display font-bold text-white text-base mt-0.5">{selectedLead.name}</h3>
                </div>
                <span className="text-[10px] font-mono text-slate-500">{selectedLead.id}</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900 p-3 rounded-xl border border-slate-850">
                <div>
                  <span className="text-slate-500 block">Mobile No.</span>
                  <span className="text-slate-200 font-mono font-medium">+91 {selectedLead.phone}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Email Address</span>
                  <span className="text-slate-200 break-all">{selectedLead.email}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-500 block">UP District</span>
                  <span className="text-slate-200 font-semibold">{selectedLead.district}</span>
                </div>
                <div className="mt-2">
                  <span className="text-slate-500 block">Assigned DISCOM</span>
                  <span className="text-slate-200 font-semibold">{selectedLead.discom}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between pb-1.5 border-b border-slate-850">
                  <span className="text-slate-400">Proposed Plant capacity</span>
                  <span className="text-amber-400 font-bold font-mono">{selectedLead.plantCapacityKw} kW</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-slate-850">
                  <span className="text-slate-400">Monthly Bill</span>
                  <span className="text-slate-200 font-mono">₹{selectedLead.monthlyBill.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pb-1.5 border-b border-slate-850">
                  <span className="text-slate-400">Rooftop Available</span>
                  <span className="text-slate-200 font-mono">{selectedLead.roofAreaSqFt} Sq Ft</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-semibold text-green-400">UP State Subsidy Benefit</span>
                  <span className="text-green-400 font-mono font-bold">₹{Math.min(30000, selectedLead.plantCapacityKw * 15000).toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Status Update Dropdown */}
              <div className="space-y-1">
                <label htmlFor="lead-status-select" className="text-xs text-slate-400">Update Lead Workflow Status</label>
                <select
                  id="lead-status-select"
                  value={selectedLead.status}
                  onChange={(e) => {
                    const s = e.target.value as Lead['status'];
                    onUpdateStatus(selectedLead.id, s);
                    setSelectedLead({ ...selectedLead, status: s });
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="New">New Inquiries</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Survey Scheduled">Survey Scheduled</option>
                  <option value="Installed">Installed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>

              {/* Remarks Area */}
              <div className="space-y-1">
                <label htmlFor="remarks-textarea" className="text-xs text-slate-400">Installer Operations Remarks</label>
                <textarea
                  id="remarks-textarea"
                  rows={3}
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  placeholder="Record customer specific requirements, survey dates, grid permissions here..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={handleSaveNotes}
                  className="w-full bg-slate-850 hover:bg-slate-800 text-slate-200 border border-slate-700 py-1.5 rounded-lg text-xs font-semibold transition-colors mt-1"
                >
                  Save Remarks
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[250px] border border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center p-5 text-center text-slate-500">
              <Eye className="h-8 w-8 text-slate-600 mb-2" />
              <p className="text-xs">Select a customer record from the list to update installation workflow notes, change scheduling, and inspect capacity specs.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
