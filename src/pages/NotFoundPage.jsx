import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF7ED] to-white flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="w-20 h-20 bg-[#F97316] rounded-full flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg">
          <MapPin size={36} className="text-white" />
        </div>
        <h1 className="font-display text-6xl font-extrabold text-[#0F172A] mb-4">404</h1>
        <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-3">This page isn&apos;t on the map</h2>
        <p className="text-slate-600 mb-8">The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.</p>
        <div className="flex justify-center gap-3">
          <Link to="/"><Button variant="secondary" icon={<ArrowLeft size={16} />}>Go Home</Button></Link>
          <Link to="/explore"><Button variant="primary" icon={<MapPin size={16} />}>Explore Events</Button></Link>
        </div>
      </div>
    </div>
  );
}
