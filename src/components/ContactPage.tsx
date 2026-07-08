import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert('Please fill in your Name, Email, and Phone number');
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
          email,
          district: 'Lucknow',
          discom: 'MVVNL',
          monthlyBill: 0,
          plantCapacityKw: 1,
          roofAreaSqFt: 100,
          status: 'New Lead',
          notes: `Contact Form Query: ${msg || 'No message provided'}`
        })
      });

      if (!response.ok) {
        throw new Error('Failed to record inquiry');
      }

      setSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setMsg('');
    } catch (err) {
      console.error('Contact submit error:', err);
      alert('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-gray-900 font-sans py-16 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-16">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            Contact Channels
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            Get In Touch
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            Have structural questions or need a customized quote? Contact our customer helpdesk or send us a physical mail.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left info column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-2xl text-gray-950">HQ Office Details</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-semibold">
                Our central engineering hubs are strategically located across major regional cities in Uttar Pradesh.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Corporate Headquarters</h5>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1">
                    URJACON SOLAR Building, Sector 12, Noida, Gautam Buddha Nagar, Uttar Pradesh - 201301
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">National Free Helpline</h5>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1 font-mono font-bold">
                    1800-180-3002 (Toll Free)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#FFF8E1] text-[#FF9800] flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Customer Support Email</h5>
                  <p className="text-gray-600 text-xs sm:text-sm mt-1 font-mono">
                    support@urjacon-solar.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right contact form column */}
          <div className="lg:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-md">
            <h3 className="font-display font-black text-xl text-gray-950 mb-6">Send an Online Message</h3>

            {success ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h4 className="font-bold text-gray-950 text-lg">Message Dispatched!</h4>
                <p className="text-gray-600 text-xs max-w-sm mx-auto leading-relaxed">
                  Excellent! Our solar consultant desk will reach out to you within 24 business hours.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="text-xs text-[#FF9800] font-black underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Amit Mishra"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. amit@yahoo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide block">Message details</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your query or structural specifications..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-150 rounded-xl p-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-[#FF9800] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gray-900 hover:bg-black text-white font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
