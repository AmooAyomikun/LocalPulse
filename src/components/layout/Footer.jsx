import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Share2, Rss, Globe, MessageCircle } from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Explore Events', to: '/explore' },
    { label: 'Create Event', to: '/events/create' },
    { label: 'For Organizers', to: '/for-organizers' },
    { label: 'Dashboard', to: '/dashboard' },
  ],
  Company: [
    { label: 'About Us', to: '/about' },
    { label: 'Blog', to: '/blog' },
    { label: 'Careers', to: '/about' },
    { label: 'Contact', to: '/about' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '/' },
    { label: 'Terms of Service', to: '/' },
    { label: 'Cookie Policy', to: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-700">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#F97316] rounded-xl flex items-center justify-center">
                <MapPin size={18} className="text-white" />
              </div>
              <span className="font-display text-xl font-bold text-[#F97316]">LocalPulse</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Hyperlocal events, map-first. Find what's happening in your neighborhood — right now.
            </p>
            <div className="flex gap-3">
              {[Share2, MessageCircle, Globe, Rss].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-[#F97316] flex items-center justify-center transition-colors duration-150">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-sm text-slate-400 hover:text-white transition-colors duration-150">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© 2026 LocalPulse · Made for African cities</p>
          <p className="text-sm text-slate-500 font-mono">Lagos · Accra · Nairobi · Kampala</p>
        </div>
      </div>
    </footer>
  );
}
