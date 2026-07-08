import React, { useState, useEffect } from 'react';
import { UP_DISTRICTS, DISCOMS } from '../data/solarData';
import { Lead } from '../types';
import { ClipboardCheck, Phone, Mail, MapPin, Layers, FileText, Zap, Sparkles, Building2, CheckCircle } from 'lucide-react';

interface InquiryFormProps {
  initialCapacity: number;
  initialMonthlyBill: number;
  initialRoofArea: number;
  onFormSubmit: (newLead: Lead) => void;
}

export default function InquiryForm({
  initialCapacity,
  initialMonthlyBill,
  initialRoofArea,
  onFormSubmit
}: InquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('Lucknow');
  const [discom, setDiscom] = useState('MVVNL');
  const [monthlyBill, setMonthlyBill] = useState(initialMonthlyBill || 3500);
  const [roofArea, setRoofArea] = useState(initialRoofArea || 400);
  const [plantCapacity, setPlantCapacity] = useState(initialCapacity || 3);
  const [notes, setNotes] = useState('');

  // Submit states
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdTicket, setCreatedTicket] = useState<Lead | null>(null);

  // Sync with initial props from calculator
  useEffect(() => {
    if (initialCapacity) setPlantCapacity(initialCapacity);
    if (initialMonthlyBill) setMonthlyBill(initialMonthlyBill);
    if (initialRoofArea) setRoofArea(initialRoofArea);
  }, [initialCapacity, initialMonthlyBill, initialRoofArea]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-detect DISCOM when district changes
  useEffect(() => {
    const selectedDistrictObj = UP_DISTRICTS.find((d) => d.name === district);
    if (selectedDistrictObj) {
      setDiscom(selectedDistrictObj.discom);
    }
  }, [district]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert('Please enter Name and Mobile number');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name,
          phone,
          email: email || 'no-email@urjacon-solar.com',
          district,
          discom,
          monthlyBill,
          plantCapacityKw: plantCapacity,
          roofAreaSqFt: roofArea,
          status: 'New Lead',
          notes: notes || 'Direct portal registration.'
        })
      });

      if (!response.ok) {
        throw new Error('Server responded with an error');
      }

      const savedLead = await response.json();
      
      // Adapt database id field for client representation
      const clientLead: Lead = {
        id: savedLead._id || savedLead.id,
        name: savedLead.name,
        phone: savedLead.phone,
        email: savedLead.email,
        district: savedLead.district,
        discom: savedLead.discom,
        plantCapacityKw: savedLead.plantCapacityKw,
        monthlyBill: savedLead.monthlyBill,
        roofAreaSqFt: savedLead.roofAreaSqFt,
        status: savedLead.status,
        dateCreated: savedLead.dateCreated,
        notes: savedLead.notes
      };

      onFormSubmit(clientLead);
      setCreatedTicket(clientLead);
      setIsSubmitted(true);

      // Reset fields except district/discom
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch (err) {
      console.error('Error submitting lead:', err);
      alert('Failed to register survey. Please check your network connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedDiscomObj = DISCOMS[discom];

  return (
    <div id="booking-form" className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden text-gray-900 text-left">
      
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#FFF8E1]/30 rounded-full blur-3xl pointer-events-none" />

      {/* Success Ticket View */}
      {isSubmitted && createdTicket ? (
        <div className="text-center py-6 animate-fade-in">
          <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="h-8 w-8 animate-bounce" />
          </div>
          <span className="bg-green-100 border border-green-200 text-green-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
            Booking Confirmed
          </span>
          <h2 className="font-display font-extrabold text-2xl text-gray-950 mt-3">Solar Survey Scheduled!</h2>
          <p className="text-gray-500 text-xs sm:text-sm max-w-lg mx-auto mt-2">
            Excellent decision! Our technical survey team in <span className="text-[#FF9800] font-semibold">{createdTicket.district}</span> will contact you within 24 business hours to organize your physical rooftop feasibility audit.
          </p>

          {/* Ticket Receipt Container */}
          <div className="max-w-md mx-auto mt-8 bg-gray-50 border border-gray-150 rounded-2xl overflow-hidden shadow-sm text-left">
            <div className="bg-[#FFF8E1] px-5 py-4 border-b border-gray-150 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-amber-900 font-mono uppercase block">Survey Ticket ID</span>
                <span className="text-xs font-mono font-bold text-gray-900 uppercase">{createdTicket.id}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-amber-900 font-mono uppercase block">Date & Time</span>
                <span className="text-xs font-mono text-gray-800">{new Date(createdTicket.dateCreated).toLocaleDateString('en-IN')}</span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-gray-400 block mb-0.5 font-bold uppercase text-[9px]">Customer Name</span>
                  <span className="font-bold text-gray-900">{createdTicket.name}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-0.5 font-bold uppercase text-[9px]">Mobile Number</span>
                  <span className="font-bold text-gray-900">+91 {createdTicket.phone}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-0.5 font-bold uppercase text-[9px]">Assigned District</span>
                  <span className="font-bold text-gray-900">{createdTicket.district}</span>
                </div>
                <div>
                  <span className="text-gray-400 block mb-0.5 font-bold uppercase text-[9px]">Regional DISCOM</span>
                  <span className="font-bold text-gray-900">{createdTicket.discom}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-gray-200 my-4 pt-3 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Proposed Plant Capacity</span>
                  <span className="font-mono font-bold text-[#FF9800]">{createdTicket.plantCapacityKw} kW System</span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-gray-500">Estimated Subsidies</span>
                  <span className="font-mono font-bold text-green-600">
                    ₹{createdTicket.plantCapacityKw >= 3 ? '1,08,000' : createdTicket.plantCapacityKw === 2 ? '90,000' : '45,000'}
                  </span>
                </div>
              </div>

              {/* DISCOM Contact */}
              <div className="bg-[#FFF8E1]/40 p-3 rounded-xl border border-[#FDB813]/20 space-y-1">
                <span className="text-[10px] text-amber-900 uppercase font-mono block">UP Utility Helpline</span>
                <div className="text-xs font-bold text-gray-800 flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#FF9800]" />
                  <span>{selectedDiscomObj?.fullName}</span>
                </div>
              </div>
            </div>
          </div>
          
          <button
            onClick={() => setIsSubmitted(false)}
            className="mt-6 bg-gray-900 hover:bg-black text-white text-xs font-extrabold uppercase tracking-widest px-6 py-2.5 rounded-full"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        /* Regular Form View */
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="font-display font-black text-xl text-gray-950 flex items-center gap-2">
              <ClipboardCheck className="h-6 w-6 text-[#FF9800]" />
              Book Your Rooftop Survey
            </h3>
            <p className="text-gray-500 text-xs mt-1 leading-relaxed">
              Fill in your consumer details below. Our field engineer will arrange an on-site physical load audit and outline a tailored installation feasibility blueprint.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* COLUMN 1: Basic Info */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Consumer Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amit Mishra"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 pl-4 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Mobile Number *</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 pl-4 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Email Address (Optional)</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="e.g. amit@yahoo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 pl-4 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                  />
                </div>
              </div>
            </div>

            {/* COLUMN 2: Solar requirements & Location */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Rooftop Area (sq. ft.)</label>
                  <input
                    type="number"
                    value={roofArea}
                    onChange={(e) => setRoofArea(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Capacity Needed (kW)</label>
                  <input
                    type="number"
                    value={plantCapacity}
                    onChange={(e) => setPlantCapacity(Number(e.target.value))}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Your District</label>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                >
                  {UP_DISTRICTS.map((dist, i) => (
                    <option key={i} value={dist.name}>{dist.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Identified DISCOM</label>
                <input
                  type="text"
                  disabled
                  value={`${discom} - ${selectedDiscomObj?.fullName || ''}`}
                  className="w-full bg-gray-100 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-500 cursor-not-allowed"
                />
              </div>
            </div>

          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Specific notes or requirements</label>
            <textarea
              rows={3}
              placeholder="e.g., Prefers Mono PERC panels, raised roof stand heights, or specific financing requests..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800] resize-none"
            />
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-[11px] text-gray-400 font-semibold text-center sm:text-left leading-relaxed">
              🔒 By submitting, you agree to connect with a certified URJACON technical partner. We never share your data.
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#FDB813] hover:bg-[#FF9800] text-gray-900 font-black px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer text-center"
            >
              Confirm Survey Booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
