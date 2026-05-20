import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Calendar, MapPin, Users, Share2, Heart, ExternalLink, Link as LinkIcon, ArrowLeft } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import { useEventsContext } from '../../context/EventsContext';
import { useAuth } from '../../context/AuthContext';
import { useRSVP } from '../../hooks/useRSVP';
import { categories } from '../../utils/categories';
import { formatEventDate, formatEventTime } from '../../utils/formatDate';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const pinIcon = L.divIcon({
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="44" viewBox="0 0 32 44"><path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 28 16 28s16-17 16-28C32 7.163 24.837 0 16 0z" fill="#F97316"/><circle cx="16" cy="16" r="7" fill="white"/></svg>`,
  className: '', iconSize: [32, 44], iconAnchor: [16, 44], popupAnchor: [0, -44],
});

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getEventById, toggleRSVP, events } = useEventsContext();
  const { user } = useAuth();
  const { isGoing, toggleRSVP: localToggle } = useRSVP();
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h1 className="font-display text-2xl font-bold text-[#0F172A] mb-2">Event not found</h1>
            <Link to="/explore" className="text-[#F97316] hover:underline">← Back to Explore</Link>
          </div>
        </div>
      </div>
    );
  }

  const cat = categories.find(c => c.key === event.category);
  const going = isGoing(event.id);
  const related = events.filter(e => e.id !== id && (e.category === event.category || e.location.address.includes('Lagos'))).slice(0, 3);

  const handleRSVP = () => {
    localToggle(event.id);
    if (user) toggleRSVP(event.id, user.id);
    toast.success(going ? 'RSVP cancelled' : "You're going! 🎉");
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <div className="pt-16">
        {/* Hero */}
        <div className="relative h-64 sm:h-80" style={{ background: `linear-gradient(135deg, ${cat?.bg || '#FFF7ED'}, white)` }}>
          <div className="absolute inset-0 flex items-center justify-center text-8xl">{cat?.emoji}</div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <Badge variant={event.category}>{cat?.label}</Badge>
          </div>
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 w-9 h-9 bg-white/90 rounded-xl flex items-center justify-center hover:bg-white transition-colors shadow">
            <ArrowLeft size={18} />
          </button>
          {event.isPromoted && (
            <div className="absolute top-4 right-4 bg-[#F97316] text-white text-xs font-bold px-3 py-1 rounded-full">⭐ Featured</div>
          )}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            {/* Main */}
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] mb-4">{event.title}</h1>

              {/* Quick info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { icon: <Calendar size={16} />, label: 'Date', value: formatEventDate(event.date) },
                  { icon: null, label: 'Time', value: formatEventTime(event.date) },
                  { icon: <Users size={16} />, label: 'Attending', value: `${event.attendees.length} going` },
                  { icon: null, label: 'Entry', value: event.isFree ? 'Free' : `₦${event.ticketPrice?.toLocaleString()}` },
                ].map(item => (
                  <div key={item.label} className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-500 mb-1">{item.label}</p>
                    <p className="font-mono text-sm font-bold text-[#0F172A]">{item.value}</p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
                <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">About this event</h2>
                <p className="text-slate-600 leading-relaxed">{event.description}</p>
                {event.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {event.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Map */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
                <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">Location</h2>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin size={16} className="text-[#F97316]" />
                  <div>
                    <p className="font-semibold text-[#0F172A] text-sm">{event.location.name}</p>
                    <p className="text-xs text-slate-500">{event.location.address}</p>
                  </div>
                </div>
                <div className="h-44 rounded-xl overflow-hidden mb-3">
                  <MapContainer center={[event.location.lat, event.location.lng]} zoom={15} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <Marker position={[event.location.lat, event.location.lng]} icon={pinIcon} />
                  </MapContainer>
                </div>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${event.location.lat},${event.location.lng}`}
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#F97316] font-semibold hover:underline"
                >
                  <ExternalLink size={14} /> Get Directions
                </a>
              </div>

              {/* Share */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm mb-6">
                <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">Share this event</h2>
                <div className="flex gap-3">
                  <a
                    href={`https://wa.me/?text=Check out this event: ${event.title} — ${window.location.href}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl text-sm font-medium hover:bg-green-600"
                  >
                    📱 WhatsApp
                  </a>
                  <button className="flex items-center gap-2 px-4 py-2 bg-sky-500 text-white rounded-xl text-sm font-medium hover:bg-sky-600">
                    <Share2 size={15} /> X/Twitter
                  </button>
                  <button
                    onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200"
                  >
                    <LinkIcon size={15} /> Copy Link
                  </button>
                </div>
              </div>

              {/* Related events */}
              {related.length > 0 && (
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">You might also like</h2>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {related.map(rel => {
                      const rc = categories.find(c => c.key === rel.category);
                      return (
                        <Link key={rel.id} to={`/events/${rel.id}`}>
                          <div className="bg-white rounded-xl p-4 border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="text-3xl mb-2">{rc?.emoji}</div>
                            <p className="font-bold text-sm text-[#0F172A] line-clamp-2">{rel.title}</p>
                            <p className="text-xs text-slate-500 mt-1 font-mono">{formatEventDate(rel.date)}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* RSVP */}
              <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm sticky top-24">
                <p className="text-sm text-slate-500 mb-1">
                  {event.isFree ? <span className="text-emerald-600 font-bold">Free Event</span> : <span className="font-mono font-bold text-[#0F172A]">₦{event.ticketPrice?.toLocaleString()}</span>}
                </p>
                <Button
                  variant={going ? 'secondary' : 'primary'}
                  fullWidth
                  size="lg"
                  onClick={handleRSVP}
                  icon={going ? null : <Heart size={18} />}
                >
                  {going ? '✓ Going!' : "I'm Going!"}
                </Button>

                {/* Attendee avatars */}
                <div className="mt-4">
                  <p className="text-xs text-slate-500 mb-2 font-mono">{event.attendees.length} people going</p>
                  <div className="flex -space-x-2">
                    {['#8B5CF6','#10B981','#F59E0B','#EC4899','#0EA5E9'].slice(0, Math.min(5, event.attendees.length)).map((c, i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                    {event.attendees.length > 5 && (
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                        +{event.attendees.length - 5}
                      </div>
                    )}
                  </div>
                </div>

                {event.maxAttendees && (
                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Capacity</span>
                      <span className="font-mono">{event.attendees.length}/{event.maxAttendees}</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#F97316] rounded-full" style={{ width: `${Math.min(100, (event.attendees.length / event.maxAttendees) * 100)}%` }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Organizer */}
              <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                <h3 className="font-bold text-[#0F172A] mb-3 text-sm">Organized by</h3>
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={event.organizer.name} size="md" />
                  <div>
                    <p className="font-bold text-[#0F172A] text-sm">{event.organizer.name}</p>
                    <p className="text-xs text-slate-500">Community Organizer</p>
                  </div>
                </div>
                <Link to="/explore" className="text-[#F97316] text-xs font-semibold hover:underline">See their events →</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
