import React from 'react';
import { ShieldCheck, Landmark, CheckCircle2, Award, ArrowUpRight, Check } from 'lucide-react';

interface SuryagharPageProps {
  onBookSurveyClick: () => void;
}

export default function SuryagharPage({ onBookSurveyClick }: SuryagharPageProps) {
  const subsidies = [
    { capacity: "1 kW System", central: "₹30,000", state: "₹15,000", total: "₹45,000" },
    { capacity: "2 kW System", central: "₹60,000", state: "₹30,000", total: "₹90,000" },
    { capacity: "3 kW System", central: "₹78,000", state: "₹30,000", total: "₹1,08,000" },
    { capacity: "Above 3 kW", central: "₹78,000 (Max Cap)", state: "₹30,000", total: "₹1,08,000" }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans py-16 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Area */}
        <div className="max-w-3xl mb-16">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            National Subsidy Docket
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            PM Surya Ghar Yojana
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            The flagship national scheme by the Ministry of New and Renewable Energy (MNRE), offering unprecedented direct benefit cash transfers to domestic rooftops.
          </p>
        </div>

        {/* Subsidy Table */}
        <div className="bg-[#F8FAFC] border border-gray-100 rounded-3xl p-6 sm:p-10 mb-16 shadow-sm">
          <h3 className="font-display font-black text-xl sm:text-2xl text-gray-950 mb-6">
            Subsidy Stack Structure for Uttar Pradesh
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Proposed Plant Size</th>
                  <th className="py-3 px-4">Central Subsidy (MNRE)</th>
                  <th className="py-3 px-4">UP State Subsidy</th>
                  <th className="py-3 px-4 text-[#FF9800]">Total Direct Subsidy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-bold text-gray-700">
                {subsidies.map((sub, i) => (
                  <tr key={i} className="hover:bg-white transition-colors">
                    <td className="py-4 px-4 text-gray-950">{sub.capacity}</td>
                    <td className="py-4 px-4">{sub.central}</td>
                    <td className="py-4 px-4">{sub.state}</td>
                    <td className="py-4 px-4 text-green-600 font-mono font-black">{sub.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 text-[11px] text-gray-400 italic">
            *Subsidy is automatically processed via Aadhaar-linked DBT within 15 days of successful net-meter deployment.
          </div>
        </div>

        {/* Eligibility & Step Checklist */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-display font-black text-2xl text-gray-950">Who Can Apply?</h3>
            <p className="text-gray-600 text-sm leading-relaxed font-semibold">
              The program is specifically designed to support domestic households looking to offset heavy utility bills. Review the core eligibility checkpoints below:
            </p>

            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="p-1 bg-[#FFF8E1] rounded-full text-[#FF9800]">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <div className="text-xs sm:text-sm">
                  <strong className="text-gray-950 block">Residential Category</strong>
                  Only domestic household active connection connections are eligible (Commercial & Institutional systems are excluded from direct subsidy).
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 bg-[#FFF8E1] rounded-full text-[#FF9800]">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <div className="text-xs sm:text-sm">
                  <strong className="text-gray-950 block">Aadhaar Linked Bank Account</strong>
                  The primary consumer account name must match the Aadhaar details for seamless bank disbursement.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="p-1 bg-[#FFF8E1] rounded-full text-[#FF9800]">
                  <Check className="h-4 w-4 stroke-[3]" />
                </div>
                <div className="text-xs sm:text-sm">
                  <strong className="text-gray-950 block">Valid Rooftop Ownership</strong>
                  Adequate concrete or structural rooftop space of at least 100 sq. ft. per kW, with zero shadow.
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#FFF8E1] border border-[#FDB813]/30 rounded-3xl p-8 space-y-6">
              <h3 className="font-display font-black text-xl text-gray-950">Let Us Handle the Documentation</h3>
              <p className="text-gray-600 text-xs sm:text-sm font-semibold leading-relaxed">
                Applying for government portals can be highly complex. Our corporate desk handles the complete MNRE docket registration, physical structural clearance, net-metering synchronization, and state bonus filings on your behalf.
              </p>
              <button
                onClick={onBookSurveyClick}
                className="w-full bg-gray-900 hover:bg-black text-white font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Apply for PM Subsidy Now &rarr;
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
