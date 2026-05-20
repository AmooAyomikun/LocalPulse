import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import Button from '../ui/Button';

const pinCards = [
  { id: 1, emoji: '🎵', title: 'Afro Night at The Buka', time: '9PM', attendees: 47, top: '15%', left: '12%', delay: 0 },
  { id: 2, emoji: '🍜', title: 'Jollof Cook-Off', time: '12PM', attendees: 134, top: '45%', left: '60%', delay: 200 },
  { id: 3, emoji: '⚽', title: 'VI 5K Run', time: '6:30AM', attendees: 89, top: '65%', left: '8%', delay: 400 },
  { id: 4, emoji: '🎨', title: 'Art Exhibition', time: '11AM', attendees: 56, top: '25%', left: '55%', delay: 600 },
];

function FloatingPinCard({ card }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), card.delay + 300);
    return () => clearTimeout(t);
  }, [card.delay]);

  return (
    <div
      className="absolute bg-white rounded-xl shadow-lg border border-slate-100 px-3 py-2 flex items-center gap-2 min-w-max"
      style={{
        top: card.top,
        left: card.left,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
        animation: visible ? `float-hover ${2.5 + card.id * 0.3}s ease-in-out infinite` : 'none',
        animationDelay: `${card.id * 0.4}s`,
      }}
    >
      <div className="w-8 h-8 bg-[#FFF7ED] rounded-lg flex items-center justify-center text-base">{card.emoji}</div>
      <div>
        <p className="text-xs font-bold text-[#0F172A] leading-none">{card.title}</p>
        <p className="text-xs text-slate-400 mt-0.5 font-mono">{card.time} · {card.attendees} going</p>
      </div>
    </div>
  );
}

// SVG pin dot for map
function MapDot({ top, left, size = 'md', color = '#F97316' }) {
  const s = size === 'lg' ? 14 : size === 'sm' ? 7 : 10;
  return (
    <div className="absolute" style={{ top, left }}>
      <div
        className="rounded-full"
        style={{ width: s, height: s, background: color, boxShadow: `0 0 0 ${s / 2}px ${color}33` }}
      />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center bg-white pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 items-center">
          {/* Left: Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFF7ED] text-[#F97316] px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 bg-[#F97316] rounded-full animate-pulse" />
              Live events near you
            </div>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold text-[#0F172A] leading-tight mb-6" style={{ textWrap: 'balance' }}>
              Your neighborhood,{' '}
              <span className="text-[#F97316]">alive and on the map.</span>
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-prose">
              Find events happening within walking distance — markets, concerts, pop-ups, and meetups — all pinned to your neighborhood.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/explore">
                <Button variant="primary" size="xl" iconRight={<ArrowRight size={20} />}>
                  Explore Events Near Me
                </Button>
              </Link>
              <Button variant="secondary" size="xl" icon={<Play size={16} />}>
                How It Works
              </Button>
            </div>
            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {['#8B5CF6','#10B981','#F59E0B','#EC4899','#0EA5E9'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                    {['A','K','T','N','E'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex gap-0.5">{'★★★★★'.split('').map((s, i) => <span key={i} className="text-amber-400 text-sm">{s}</span>)}</div>
                <p className="text-xs text-slate-500 font-medium">Trusted by <span className="font-mono text-[#0F172A]">12,000+</span> residents in Lagos, Accra &amp; Nairobi</p>
              </div>
            </div>
          </div>

          {/* Right: Animated map mockup */}
          <div className="relative h-[480px] lg:h-[560px] hidden sm:block">
            {/* Map background */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
              style={{ background: 'linear-gradient(135deg, #e8f5e9 0%, #e3f2fd 40%, #f3e5f5 100%)' }}>
              {/* Grid lines */}
              <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94A3B8" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
              {/* Roads */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="40%" x2="100%" y2="45%" stroke="#CBD5E1" strokeWidth="6" />
                <line x1="30%" y1="0" x2="35%" y2="100%" stroke="#CBD5E1" strokeWidth="4" />
                <line x1="0" y1="70%" x2="100%" y2="68%" stroke="#E2E8F0" strokeWidth="3" />
                <line x1="65%" y1="0" x2="60%" y2="100%" stroke="#E2E8F0" strokeWidth="3" />
              </svg>
              {/* Map dots */}
              {[['20%','30%','lg'],['55%','50%','md'],['75%','25%','sm'],['40%','70%','md'],['80%','65%','sm'],['15%','60%','sm']].map(([t, l, s], i) => (
                <MapDot key={i} top={t} left={l} size={s} color={i % 3 === 0 ? '#22D3EE' : '#F97316'} />
              ))}
              {/* User dot */}
              <div className="absolute" style={{ top: '50%', left: '40%' }}>
                <div className="w-5 h-5 bg-[#22D3EE] rounded-full border-3 border-white shadow-lg user-location-dot" />
              </div>
              {/* Pin cards overlay */}
              {pinCards.map(card => <FloatingPinCard key={card.id} card={card} />)}
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#F97316] rounded-full opacity-10 blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#22D3EE] rounded-full opacity-10 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
