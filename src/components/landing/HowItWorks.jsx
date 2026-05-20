import React from 'react';
import { MapPin, SlidersHorizontal, Calendar } from 'lucide-react';

const steps = [
  { icon: <MapPin size={28} />, num: '01', title: 'Set your location', desc: 'Drop a pin or allow GPS. LocalPulse shows everything happening within your chosen radius — from 1 to 25km.' },
  { icon: <SlidersHorizontal size={28} />, num: '02', title: 'Filter your vibe', desc: 'Pick categories, date range, and distance. Find exactly the kind of event you\'re in the mood for.' },
  { icon: <Calendar size={28} />, num: '03', title: 'Show up. RSVP. Share.', desc: 'One-tap RSVP, share to WhatsApp, get a reminder. No algorithm. No noise. Just your neighborhood.' },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">Three steps to your next great evening</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[16.67%] right-[16.67%] h-0.5 bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F97316] opacity-30" />
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-full bg-[#FFF7ED] flex items-center justify-center text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-all duration-200 shadow-sm">
                  {step.icon}
                </div>
                <span className="absolute -top-1 -right-1 w-7 h-7 bg-[#0F172A] text-white text-xs font-bold rounded-full flex items-center justify-center font-mono">{step.num}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F172A] mb-3">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
