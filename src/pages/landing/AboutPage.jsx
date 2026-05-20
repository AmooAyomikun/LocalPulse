import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const team = [
  { name: 'Kofi Mensah', role: 'CEO & Co-Founder', city: 'Accra', emoji: '👨🏿', bio: 'Community organizer turned tech founder. Built 3 event platforms before LocalPulse.' },
  { name: 'Amaka Obi', role: 'CTO & Co-Founder', city: 'Lagos', emoji: '👩🏾', bio: 'Ex-Google engineer. Believes maps should be the default UI for everything local.' },
  { name: 'Tunde Adeyemi', role: 'Head of Growth', city: 'Lagos', emoji: '👨🏾', bio: 'Grew 3 Nigerian startups from 0 to 100k users. Sports and nightlife event addict.' },
  { name: 'Nadia Kamau', role: 'Head of Design', city: 'Nairobi', emoji: '👩🏽', bio: 'Award-winning product designer. Believes beautiful interfaces build better communities.' },
];

const cities = [
  { name: 'Lagos', flag: '🇳🇬', desc: 'Victoria Island, Lekki, Surulere', active: true },
  { name: 'Accra', flag: '🇬🇭', desc: 'Osu, East Legon, Airport Residential', active: true },
  { name: 'Nairobi', flag: '🇰🇪', desc: 'Westlands, Karen, CBD', active: true },
  { name: 'Kampala', flag: '🇺🇬', desc: 'Kololo, Nakasero, Ntinda', active: false },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-[#0F172A] to-slate-800 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            Community is the <span className="text-[#F97316]">product.</span>
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            We believe the best events happen within walking distance. LocalPulse exists to make sure you never miss them.
          </p>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-12">The problem with other platforms</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Facebook Events', problem: 'Algorithm-driven. You see what Facebook wants you to see, not what\'s near you.' },
              { name: 'Meetup.com', problem: 'Expensive for organizers, declining user base. Not built for African cities.' },
              { name: 'Nextdoor', problem: 'Too noisy. Lost in neighborhood complaints. Events get buried.' },
            ].map(p => (
              <div key={p.name} className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                <div className="text-2xl mb-3">❌</div>
                <h3 className="font-bold text-[#0F172A] mb-2">{p.name}</h3>
                <p className="text-slate-600 text-sm">{p.problem}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 bg-[#FFF7ED] rounded-2xl p-8 text-center border border-orange-100">
            <div className="text-3xl mb-3">✅</div>
            <h3 className="font-display text-2xl font-bold text-[#0F172A] mb-2">LocalPulse</h3>
            <p className="text-slate-600">Map-first. Neighborhood-scoped. No algorithm. Built for African cities.</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-12">Our story</h2>
          <div className="space-y-8">
            {[
              { year: '2024', event: 'Kofi and Amaka meet at a Lagos tech meetup they nearly missed because the event was buried on Facebook.' },
              { year: 'Jan 2025', event: 'First prototype launched in Victoria Island. 200 users in the first week.' },
              { year: 'Jun 2025', event: 'Expanded to Accra after Kofi\'s Saturday Market event hit 500 RSVPs.' },
              { year: 'Jan 2026', event: 'Launched in Nairobi. 12,000 active users across 3 cities.' },
            ].map((item, i) => (
              <div key={i} className="flex gap-6">
                <div className="text-right w-24 flex-shrink-0">
                  <span className="font-mono text-sm font-bold text-[#F97316]">{item.year}</span>
                </div>
                <div className="relative">
                  <div className="absolute -left-3 top-1.5 w-2 h-2 bg-[#F97316] rounded-full" />
                  <div className="absolute -left-2.5 top-3.5 w-0.5 h-full bg-slate-200 last:hidden" />
                  <p className="text-slate-600 pl-2">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-12">The team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <div key={member.name} className="text-center bg-slate-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="text-5xl mb-4">{member.emoji}</div>
                <h3 className="font-bold text-[#0F172A]">{member.name}</h3>
                <p className="text-[#F97316] text-sm font-medium mb-2">{member.role}</p>
                <p className="text-xs text-slate-500 mb-2">📍 {member.city}</p>
                <p className="text-sm text-slate-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section className="py-20 bg-[#0F172A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-center mb-12">Cities we serve</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cities.map(city => (
              <div key={city.name} className={`rounded-2xl p-5 border ${city.active ? 'border-[#F97316]/30 bg-slate-800' : 'border-slate-700 bg-slate-800/50 opacity-60'}`}>
                <div className="text-3xl mb-3">{city.flag}</div>
                <h3 className="font-bold text-white">{city.name}</h3>
                <p className="text-sm text-slate-400">{city.desc}</p>
                {!city.active && <span className="text-xs text-[#F97316] mt-2 block">Coming soon</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white text-center">
        <h2 className="font-display text-3xl font-bold text-[#0F172A] mb-4">Join your neighborhood</h2>
        <p className="text-slate-600 mb-8">Find what&apos;s happening near you. It takes 30 seconds to sign up.</p>
        <Link to="/signup"><Button variant="primary" size="xl">Get Started Free</Button></Link>
      </section>

      <Footer />
    </div>
  );
}
