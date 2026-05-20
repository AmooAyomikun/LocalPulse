import React, { useState } from 'react';
import Navbar from '../../components/layout/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useEventsContext } from '../../context/EventsContext';
import { useRSVP } from '../../hooks/useRSVP';
import { categories } from '../../utils/categories';
import { formatEventDate } from '../../utils/formatDate';
import Avatar from '../../components/ui/Avatar';
import Tabs from '../../components/ui/Tabs';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { Edit2, Plus, Calendar, MapPin, Users, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const TABS = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past Events' },
  { key: 'myevents', label: 'My Events' },
  { key: 'interests', label: 'Interests' },
];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const { events, deleteEvent } = useEventsContext();
  const { rsvps } = useRSVP();
  const [tab, setTab] = useState('upcoming');
  const [interests, setInterests] = useState(user?.interests || []);

  const rsvpEvents = events.filter(e => rsvps.includes(e.id));
  const upcoming = rsvpEvents.filter(e => new Date(e.date) >= new Date());
  const past = rsvpEvents.filter(e => new Date(e.date) < new Date());
  const myEvents = events.filter(e => e.organizer?.id === user?.id);

  const toggleInterest = (key) => {
    setInterests(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const saveInterests = () => {
    updateUser({ interests });
    toast.success('Interests saved!');
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this event?')) {
      deleteEvent(id);
      toast.success('Event deleted');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <div className="pt-16">
        {/* Cover */}
        <div className="h-40 sm:h-52 bg-gradient-to-r from-[#F97316] to-[#FBBF24]" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end gap-4 -mt-12 mb-6">
            <div className="w-24 h-24 rounded-2xl border-4 border-white shadow-lg bg-[#FFF7ED] flex items-center justify-center text-4xl flex-shrink-0">
              {user?.name?.[0] || '👤'}
            </div>
            <div className="flex-1 pb-2">
              <h1 className="font-display text-2xl font-bold text-[#0F172A]">{user?.name}</h1>
              <p className="text-slate-500 flex items-center gap-1 text-sm"><MapPin size={12} />{user?.city}</p>
            </div>
            <div className="pb-2">
              <Button variant="secondary" size="sm" icon={<Edit2 size={14} />}>Edit Profile</Button>
            </div>
          </div>

          {/* Stats + Toggle */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Events Attended', value: rsvps.length },
              { label: 'Events Created', value: myEvents.length },
              { label: 'Member Since', value: '2025' },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm text-center">
                <p className="font-mono text-xl font-bold text-[#0F172A]">{s.value}</p>
                <p className="text-xs text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <Tabs tabs={TABS} activeTab={tab} onChange={setTab} />

          <div className="py-6">
            {/* Upcoming */}
            {tab === 'upcoming' && (
              <div>
                {upcoming.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-5xl mb-4">📅</div>
                    <h3 className="font-bold text-[#0F172A] mb-2">No upcoming events</h3>
                    <p className="text-slate-500 text-sm mb-4">RSVP to events on the explore page</p>
                    <Link to="/explore"><Button variant="primary">Explore Events</Button></Link>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {upcoming.map(e => {
                      const cat = categories.find(c => c.key === e.category);
                      return (
                        <div key={e.id} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex gap-3">
                          <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: cat?.bg }}>{cat?.emoji}</div>
                          <div className="flex-1 min-w-0">
                            <Link to={`/events/${e.id}`}><h3 className="font-bold text-[#0F172A] text-sm hover:text-[#F97316] truncate">{e.title}</h3></Link>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">{formatEventDate(e.date)}</p>
                            <p className="text-xs text-slate-500 truncate">{e.location.name}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Past */}
            {tab === 'past' && (
              <div>
                {past.length === 0 ? (
                  <div className="text-center py-16"><div className="text-5xl mb-4">🕐</div><p className="text-slate-500">No past events yet</p></div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {past.map(e => {
                      const cat = categories.find(c => c.key === e.category);
                      return (
                        <div key={e.id} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex gap-3 opacity-75">
                          <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: cat?.bg }}>{cat?.emoji}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-[#0F172A] text-sm truncate">{e.title}</h3>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">{formatEventDate(e.date)}</p>
                            <button className="text-xs text-[#F97316] font-semibold mt-1">Leave a Review →</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* My Events */}
            {tab === 'myevents' && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-slate-500">{myEvents.length} events created</span>
                  <Link to="/events/create"><Button variant="primary" size="sm" icon={<Plus size={14} />}>Create Event</Button></Link>
                </div>
                {myEvents.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-5xl mb-4">✏️</div>
                    <h3 className="font-bold text-[#0F172A] mb-2">No events yet</h3>
                    <Link to="/events/create"><Button variant="primary">Create your first event</Button></Link>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {myEvents.map(e => {
                      const cat = categories.find(c => c.key === e.category);
                      return (
                        <div key={e.id} className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: cat?.bg }}>{cat?.emoji}</div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-bold text-[#0F172A] text-sm truncate">{e.title}</h3>
                              <p className="text-xs text-slate-500 font-mono">{formatEventDate(e.date)}</p>
                              <Badge variant={e.status} size="sm">{e.status}</Badge>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Link to={`/events/${e.id}/edit`} className="flex-1">
                              <Button variant="secondary" size="sm" fullWidth icon={<Edit2 size={13} />}>Edit</Button>
                            </Link>
                            <Button variant="danger" size="sm" icon={<Trash2 size={13} />} onClick={() => handleDelete(e.id)}>Delete</Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Interests */}
            {tab === 'interests' && (
              <div>
                <p className="text-slate-600 mb-4">Choose your interests to get personalized event recommendations.</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {categories.map(cat => (
                    <button
                      key={cat.key}
                      onClick={() => toggleInterest(cat.key)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${
                        interests.includes(cat.key) ? 'text-white border-transparent' : 'bg-white text-slate-600 border-slate-200'
                      }`}
                      style={interests.includes(cat.key) ? { background: cat.color, borderColor: cat.color } : {}}
                    >
                      {cat.emoji} {cat.label}
                    </button>
                  ))}
                </div>
                <Button variant="primary" onClick={saveInterests}>Save Interests</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
