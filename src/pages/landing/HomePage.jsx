import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import HeroSection from '../../components/landing/HeroSection';
import CategoryGrid from '../../components/landing/CategoryGrid';
import HowItWorks from '../../components/landing/HowItWorks';
import TestimonialsRow from '../../components/landing/TestimonialsRow';
import DigestCTA from '../../components/landing/DigestCTA';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart2, Users, Zap, Target } from 'lucide-react';
import Button from '../../components/ui/Button';

function OrganizerTeaser() {
  const features = [
    { icon: <Zap size={16} />, text: 'Publish in under 2 minutes' },
    { icon: <Users size={16} />, text: 'Track RSVPs in real time' },
    { icon: <Target size={16} />, text: 'Radius-based targeting' },
    { icon: <BarChart2 size={16} />, text: 'Full analytics dashboard' },
  ];
  return (
    <section className="py-20 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-[#F97316]/20 text-[#F97316] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">For Organizers</div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-6">
              Publish your event in 2 minutes. Track who&apos;s coming.
            </h2>
            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <span className="w-7 h-7 bg-[#F97316]/20 text-[#F97316] rounded-lg flex items-center justify-center flex-shrink-0">{f.icon}</span>
                  {f.text}
                </li>
              ))}
            </ul>
            <Link to="/for-organizers">
              <Button variant="primary" size="lg" iconRight={<ArrowRight size={18} />}>I&apos;m an Organizer</Button>
            </Link>
          </div>
          {/* Dashboard mockup */}
          <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
            <div className="flex gap-2 mb-4">
              {['bg-red-500','bg-yellow-400','bg-green-500'].map((c, i) => <div key={i} className={`w-3 h-3 rounded-full ${c}`} />)}
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {[['Total RSVPs','1,240','↑ 12%'],['Events Published','8','↑ 2 new'],['Avg Attendance','74%','↑ 6%'],['Profile Views','3,820','↑ 24%']].map(([label, val, delta]) => (
                <div key={label} className="bg-slate-700 rounded-xl p-3">
                  <p className="text-xs text-slate-400 mb-1">{label}</p>
                  <p className="font-mono text-lg font-bold text-white">{val}</p>
                  <p className="text-xs text-emerald-400">{delta}</p>
                </div>
              ))}
            </div>
            <div className="bg-slate-700 rounded-xl p-3 h-24 flex items-end gap-1">
              {[40,65,45,80,60,95,75,88,50,72].map((h, i) => (
                <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i === 6 ? '#F97316' : '#475569' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CategoryGrid />
      <HowItWorks />
      <OrganizerTeaser />
      <TestimonialsRow />
      <DigestCTA />
      <Footer />
    </div>
  );
}
