import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { Check, ChevronDown, ChevronUp, Calendar, Users, BarChart2, Target, Bell, Star } from 'lucide-react';

const features = [
  { icon: <Calendar size={22} />, title: 'Event Creation', desc: '3-step form with cover image, location picker, and ticket pricing.' },
  { icon: <Users size={22} />, title: 'RSVP Tracking', desc: 'See who\'s coming in real time. Attendee list with interest profiles.' },
  { icon: <Target size={22} />, title: 'Radius Targeting', desc: 'Reach people within your chosen radius. No wasted impressions.' },
  { icon: <Star size={22} />, title: 'Promoted Listings', desc: 'Pin your event to the top of search results for your area.' },
  { icon: <BarChart2 size={22} />, title: 'Full Analytics', desc: 'Page views, RSVP funnel, traffic sources, attendee interests.' },
  { icon: <Bell size={22} />, title: 'Digest Inclusion', desc: 'Guaranteed slot in the weekly email digest sent to local subscribers.' },
];

const pricing = [
  { name: 'Free', price: '₦0', period: '/mo', color: 'border-slate-200', cta: 'Get Started', ctaVariant: 'secondary',
    features: ['3 events per month', 'RSVP tracking', 'Basic analytics', 'Map listing', 'Community support'] },
  { name: 'Organizer Pro', price: '₦2,500', period: '/mo', color: 'border-[#F97316]', popular: true, cta: 'Start Free Trial', ctaVariant: 'primary',
    features: ['Unlimited events', 'RSVP tracking', 'Full analytics', 'Featured listing', 'Priority map placement', 'Email support'] },
  { name: 'Business', price: '₦8,000', period: '/mo', color: 'border-navy', cta: 'Contact Sales', ctaVariant: 'secondary',
    features: ['Everything in Pro', 'Analytics export (CSV)', 'Priority support', 'Custom branding', 'API access', 'Dedicated account manager'] },
];

const faqs = [
  { q: 'How quickly can I publish my first event?', a: 'Under 2 minutes. Our 3-step form is designed for speed. Fill in the basics, set your location on the map, and hit publish.' },
  { q: 'Do I need to pay to list an event?', a: 'No. The Free plan includes 3 events per month with full RSVP tracking at no cost.' },
  { q: 'What does "featured listing" mean?', a: 'Featured events appear first in search results for your radius and get an orange badge on the map.' },
  { q: 'Can I see who\'s coming to my event?', a: 'Yes. Every plan includes the attendee list with names and interest profiles.' },
  { q: 'What cities is LocalPulse available in?', a: 'Currently Lagos, Accra, and Nairobi. Kampala is coming Q3 2026.' },
  { q: 'Can I cancel my subscription anytime?', a: 'Yes. No contracts. Cancel any time from your settings page.' },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 py-5">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left gap-4">
        <span className="font-semibold text-[#0F172A]">{q}</span>
        {open ? <ChevronUp size={18} className="text-[#F97316] flex-shrink-0" /> : <ChevronDown size={18} className="text-slate-400 flex-shrink-0" />}
      </button>
      {open && <p className="mt-3 text-slate-600 text-sm leading-relaxed">{a}</p>}
    </div>
  );
}

export default function OrganizersPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero */}
      <section className="pt-24 pb-20 bg-gradient-to-br from-[#0F172A] to-slate-800 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            Your event deserves to be <span className="text-[#F97316]">found.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8">Stop posting in Telegram groups. Publish on the map where people are already looking.</p>
          <Link to="/signup"><Button variant="primary" size="xl">Create Your First Event Free</Button></Link>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-12">Everything you need to run great events</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(f => (
              <div key={f.title} className="bg-slate-50 rounded-2xl p-6 hover:bg-[#FFF7ED] transition-colors group">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#F97316] shadow-sm mb-4 group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                  {f.icon}
                </div>
                <h3 className="font-bold text-[#0F172A] mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-4">Simple, transparent pricing</h2>
          <p className="text-center text-slate-600 mb-12">Start free. Upgrade when you need more.</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricing.map(plan => (
              <div key={plan.name} className={`bg-white rounded-2xl p-6 border-2 ${plan.color} relative ${plan.popular ? 'shadow-xl' : 'shadow-sm'}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F97316] text-white text-xs font-bold px-4 py-1 rounded-full">MOST POPULAR</div>
                )}
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-5">
                  <span className="font-mono text-3xl font-bold text-[#0F172A]">{plan.price}</span>
                  <span className="text-slate-500 text-sm">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <Check size={15} className="text-emerald-500 flex-shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/signup"><Button variant={plan.ctaVariant} fullWidth>{plan.cta}</Button></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-[#0F172A] text-center mb-12">Frequently asked questions</h2>
          {faqs.map(faq => <FAQItem key={faq.q} {...faq} />)}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-[#F97316] text-white text-center">
        <h2 className="font-display text-3xl font-bold mb-4">Ready to reach your neighborhood?</h2>
        <p className="text-white/80 mb-8">Join 3,000+ organizers already using LocalPulse.</p>
        <Link to="/signup"><Button variant="secondary" size="xl">Start for Free</Button></Link>
      </section>

      <Footer />
    </div>
  );
}
