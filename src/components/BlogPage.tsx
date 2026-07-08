import React from 'react';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      title: "How to Apply for PM Surya Ghar Subsidy in UP (2026 Guide)",
      desc: "Step-by-step instructions on navigating the national docket. Learn how to secure your direct benefit bank credit of ₹1.08 Lakhs within 15 working days after the physical net-meter installation.",
      image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=600",
      date: "July 05, 2026",
      author: "Er. Sumit Giri",
      read: "5 min read"
    },
    {
      title: "On-Grid vs Off-Grid vs Hybrid Solar: Which is Best for You?",
      desc: "An in-depth technical analysis of rooftop backup structures, power-bank setups, and UP DISCOM synchronization rules. If you face heavy power-cuts, a Hybrid solution might be highly recommended.",
      image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600",
      date: "June 28, 2026",
      author: "Aditi Mishra",
      read: "8 min read"
    },
    {
      title: "Maximizing Solar ROI: 5 Critical Maintenance Best Practices",
      desc: "Simple steps like routine cleaning (washing down panels with clean water) every two weeks, checking shadow layouts, and reading string inverter logs can boost your cumulative generation yield by up to 18%.",
      image: "https://images.unsplash.com/photo-1620038634863-aa0f18826720?auto=format&fit=crop&q=80&w=600",
      date: "May 14, 2026",
      author: "Karan Gupta",
      read: "4 min read"
    }
  ];

  return (
    <div className="bg-white text-gray-900 font-sans py-16 animate-fade-in text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mb-16">
          <span className="bg-[#FFF8E1] border border-[#FDB813]/30 text-amber-800 text-[10px] px-3.5 py-1.5 rounded-full font-black uppercase tracking-widest inline-block mb-3">
            Solar Guides & News
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5.5xl leading-none tracking-tight text-gray-900">
            Solar Knowledge Portal
          </h1>
          <p className="text-gray-500 text-sm sm:text-base mt-4 leading-relaxed font-semibold">
            Stay updated with structural guidelines, state subsidy regulations, and optimal engineering tips.
          </p>
        </div>

        {/* Blog Post List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <article key={i} className="group border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="h-56 overflow-hidden relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800";
                    }}
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-mono font-bold uppercase">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.read}</span>
                  </div>
                  <h3 className="font-display font-black text-lg text-gray-950 group-hover:text-[#FF9800] transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-semibold">
                    {post.desc}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-gray-50 mt-6 flex justify-between items-center bg-gray-50/50">
                <span className="text-[10px] font-mono font-bold text-gray-500 uppercase">Author: {post.author}</span>
                <span className="text-xs font-bold text-[#FF9800] group-hover:underline flex items-center gap-1 cursor-pointer">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
