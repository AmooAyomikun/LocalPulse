import React from 'react';

const testimonials = [
  { name: 'Amaka O.', city: 'Victoria Island, Lagos', quote: 'I used to miss every event because I found out too late on Instagram. LocalPulse shows me what\'s happening this weekend, right on a map. I\'ve been to 8 events in 3 weeks!', stars: 5, emoji: '👩🏾' },
  { name: 'Kweku A.', city: 'Osu, Accra', quote: 'The map view is genius. I found a jazz night 500m from my house I never knew existed. Now it\'s my Friday ritual.', stars: 5, emoji: '👨🏿' },
  { name: 'Wanjiku M.', city: 'Westlands, Nairobi', quote: 'As someone who moved to Nairobi 6 months ago, LocalPulse helped me meet people and discover my neighborhood in a way nothing else could.', stars: 5, emoji: '👩🏽' },
];

export default function TestimonialsRow() {
  return (
    <section className="py-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold text-[#0F172A] mb-4">What the neighborhood is saying</h2>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-4 md:grid md:grid-cols-3 md:overflow-x-visible">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 min-w-[280px] flex-shrink-0 md:min-w-0 hover:shadow-md transition-shadow duration-200">
              <div className="flex gap-0.5 mb-4">{'★★★★★'.split('').map((s, j) => <span key={j} className="text-amber-400">★</span>)}</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FFF7ED] flex items-center justify-center text-xl">{t.emoji}</div>
                <div>
                  <p className="font-semibold text-[#0F172A] text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
