import React, { useState, useReducer } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, Upload, MapPin } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useEventsContext } from '../../context/EventsContext';
import { useAuth } from '../../context/AuthContext';
import { categories } from '../../utils/categories';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import toast from 'react-hot-toast';

const pinIcon = L.divIcon({
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="44" viewBox="0 0 32 44"><path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 28 16 28s16-17 16-28C32 7.163 24.837 0 16 0z" fill="#F97316"/><circle cx="16" cy="16" r="7" fill="white"/></svg>`,
  className: '', iconSize: [32, 44], iconAnchor: [16, 44],
});

const initialState = {
  title: '', category: '', description: '', coverImage: '',
  date: '', time: '', endDate: '', endTime: '',
  locationName: '', address: '', lat: 6.4281, lng: 3.4219,
  isFree: true, ticketPrice: '',
  maxAttendees: '', tags: '', isPublic: true,
};

function reducer(state, action) {
  return { ...state, ...action };
}

function PickLocation({ onPick }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) });
  return null;
}

const STEPS = ['Basic Info', 'Time & Location', 'Settings & Review'];

export default function CreateEventPage({ editMode }) {
  const [step, setStep] = useState(0);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { createEvent } = useEventsContext();
  const { user } = useAuth();
  const navigate = useNavigate();

  const set = (field) => (e) => dispatch({ [field]: e.target?.value ?? e });
  const setVal = (field, val) => dispatch({ [field]: val });

  const validateStep = () => {
    const errs = {};
    if (step === 0) {
      if (!state.title.trim()) errs.title = 'Title is required';
      if (!state.category) errs.category = 'Choose a category';
      if (state.description.length < 50) errs.description = 'Description must be at least 50 characters';
    }
    if (step === 1) {
      if (!state.date) errs.date = 'Date is required';
      if (!state.time) errs.time = 'Time is required';
      if (!state.locationName.trim()) errs.locationName = 'Location name is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => { if (validateStep()) setStep(s => s + 1); };
  const handleBack = () => setStep(s => s - 1);

  const handleSubmit = () => {
    setSubmitting(true);
    const dateStr = state.date && state.time ? `${state.date}T${state.time}:00Z` : new Date().toISOString();
    const newEvent = {
      title: state.title,
      description: state.description,
      category: state.category,
      coverImage: '',
      date: dateStr,
      endDate: state.endDate ? `${state.endDate}T${state.endTime || '23:59'}:00Z` : null,
      location: {
        name: state.locationName,
        address: state.address,
        lat: state.lat,
        lng: state.lng,
      },
      organizer: { id: user?.id, name: user?.name, avatar: user?.avatar || '' },
      isFree: state.isFree,
      ticketPrice: state.isFree ? null : Number(state.ticketPrice),
      maxAttendees: state.maxAttendees ? Number(state.maxAttendees) : null,
      tags: state.tags.split(',').map(t => t.trim()).filter(Boolean),
      status: 'live',
    };
    const created = createEvent(newEvent);
    toast.success('Event published! 🎉');
    setSubmitting(false);
    navigate(`/events/${created.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <div className="pt-24 pb-16 max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-[#0F172A] mb-1">{editMode ? 'Edit Event' : 'Create Event'}</h1>
          <p className="text-slate-500">Step {step + 1} of {STEPS.length} — {STEPS[step]}</p>
        </div>

        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex-1">
              <div className={`h-1.5 rounded-full transition-all duration-300 ${i <= step ? 'bg-[#F97316]' : 'bg-slate-200'}`} />
              <p className={`text-xs mt-1.5 font-medium ${i === step ? 'text-[#F97316]' : 'text-slate-400'}`}>{s}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          {/* Step 1 */}
          {step === 0 && (
            <div className="space-y-5">
              <Input label="Event Title *" placeholder="e.g. Afro Night at The Buka" value={state.title}
                onChange={set('title')} error={errors.title}
                onBlur={() => !state.title.trim() && setErrors(e => ({...e, title:'Title is required'}))} />

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Category *</label>
                {errors.category && <p className="text-xs text-red-500 mb-2">{errors.category}</p>}
                <div className="grid grid-cols-3 gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setVal('category', cat.key)}
                      className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-xs font-semibold transition-all duration-150 ${
                        state.category === cat.key ? 'border-current' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                      }`}
                      style={state.category === cat.key ? { borderColor: cat.color, background: cat.bg, color: cat.color } : {}}
                    >
                      <span className="text-2xl">{cat.emoji}</span>
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between">
                  <label className="block text-sm font-semibold text-[#0F172A] mb-1.5">Description *</label>
                  <span className={`text-xs ${state.description.length < 50 ? 'text-red-400' : 'text-slate-400'} font-mono`}>{state.description.length}/1500</span>
                </div>
                <textarea
                  placeholder="Describe your event (minimum 50 characters)..."
                  value={state.description}
                  onChange={set('description')}
                  rows={5}
                  maxLength={1500}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] resize-none ${errors.description ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                />
                {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Cover Image</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-[#F97316] transition-colors cursor-pointer">
                  <Upload size={24} className="mx-auto text-slate-400 mb-2" />
                  <p className="text-sm text-slate-500">Drag & drop or click to upload</p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 5MB</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Input label="Start Date *" type="date" value={state.date} onChange={set('date')} error={errors.date}
                  onBlur={() => !state.date && setErrors(e => ({...e, date:'Date is required'}))} />
                <Input label="Start Time *" type="time" value={state.time} onChange={set('time')} error={errors.time} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="End Date (optional)" type="date" value={state.endDate} onChange={set('endDate')} />
                <Input label="End Time" type="time" value={state.endTime} onChange={set('endTime')} />
              </div>
              <Input label="Location Name *" placeholder="e.g. Freedom Park, Lagos" icon={<MapPin size={16}/>}
                value={state.locationName} onChange={set('locationName')} error={errors.locationName}
                onBlur={() => !state.locationName.trim() && setErrors(e => ({...e, locationName:'Required'}))} />
              <Input label="Full Address" placeholder="Street address" value={state.address} onChange={set('address')} />

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Map Location — click to set pin</label>
                <div className="h-52 rounded-xl overflow-hidden border border-slate-200">
                  <MapContainer center={[state.lat, state.lng]} zoom={13} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <PickLocation onPick={(lat, lng) => { setVal('lat', lat); setVal('lng', lng); }} />
                    <Marker position={[state.lat, state.lng]} icon={pinIcon} />
                  </MapContainer>
                </div>
                <p className="text-xs text-slate-400 mt-1 font-mono">Pin: {state.lat.toFixed(4)}, {state.lng.toFixed(4)}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Pricing</label>
                <div className="flex gap-3 mb-3">
                  {[true, false].map(free => (
                    <button
                      key={String(free)}
                      type="button"
                      onClick={() => setVal('isFree', free)}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${state.isFree === free ? 'border-[#F97316] bg-[#FFF7ED] text-[#F97316]' : 'border-slate-200 text-slate-600'}`}
                    >
                      {free ? 'Free' : 'Paid'}
                    </button>
                  ))}
                </div>
                {!state.isFree && (
                  <Input label="Ticket Price (₦)" type="number" placeholder="e.g. 5000" value={state.ticketPrice} onChange={set('ticketPrice')} />
                )}
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 2 && (
            <div className="space-y-5">
              <Input label="Max Attendees (optional)" type="number" placeholder="Leave blank for unlimited" value={state.maxAttendees} onChange={set('maxAttendees')} />
              <Input label="Tags (comma-separated)" placeholder="afrobeats, nightlife, free" value={state.tags} onChange={set('tags')} />
              <div>
                <label className="block text-sm font-semibold text-[#0F172A] mb-2">Visibility</label>
                <div className="flex gap-3">
                  {[true, false].map(pub => (
                    <button key={String(pub)} type="button" onClick={() => setVal('isPublic', pub)}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold border-2 transition-all ${state.isPublic === pub ? 'border-[#F97316] bg-[#FFF7ED] text-[#F97316]' : 'border-slate-200 text-slate-600'}`}>
                      {pub ? '🌍 Public' : '🔒 Invite Only'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Review summary */}
              <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                <h3 className="font-bold text-[#0F172A] mb-3">Review Summary</h3>
                <div className="space-y-2 text-sm">
                  {[
                    ['Title', state.title],
                    ['Category', categories.find(c=>c.key===state.category)?.label || '-'],
                    ['Date', state.date && state.time ? `${state.date} at ${state.time}` : '-'],
                    ['Location', state.locationName || '-'],
                    ['Entry', state.isFree ? 'Free' : `₦${state.ticketPrice}`],
                    ['Capacity', state.maxAttendees || 'Unlimited'],
                  ].map(([label, val]) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-slate-500">{label}</span>
                      <span className="font-medium text-[#0F172A] text-right max-w-[60%] truncate">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-slate-100">
            {step > 0 && (
              <Button variant="secondary" onClick={handleBack} icon={<ArrowLeft size={16} />} size="lg">Back</Button>
            )}
            <div className="flex-1" />
            {step < 2 ? (
              <Button variant="primary" onClick={handleNext} iconRight={<ArrowRight size={16} />} size="lg">Next</Button>
            ) : (
              <Button variant="primary" onClick={handleSubmit} loading={submitting} icon={<Check size={16} />} size="lg">
                Publish Event
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
