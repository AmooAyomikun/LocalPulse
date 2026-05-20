import React, { useState, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Plus, MapPin, Users, Filter } from 'lucide-react';
import Navbar from '../../components/layout/Navbar';
import EventMap from '../../components/map/EventMap';
import { useEventsContext } from '../../context/EventsContext';
import { useGeolocation } from '../../hooks/useGeolocation';
import { categories } from '../../utils/categories';
import { formatEventDate, formatEventTime } from '../../utils/formatDate';
import { calcDistance, formatDistance as fmtDist } from '../../utils/distanceCalc';
import Badge from '../../components/ui/Badge';

const DATE_OPTIONS = [
  { key: 'all', label: 'All Dates' },
  { key: 'today', label: 'Today' },
  { key: 'tomorrow', label: 'Tomorrow' },
  { key: 'weekend', label: 'This Weekend' },
  { key: 'week', label: 'This Week' },
];

const catColors = { music: 'music', food: 'food', sports: 'sports', education: 'education', arts: 'arts', community: 'community' };

function EventListCard({ event, userLat, userLng, isActive, onClick }) {
  const cat = categories.find(c => c.key === event.category);
  const dist = fmtDist(calcDistance(userLat, userLng, event.location.lat, event.location.lng));

  return (
    <Link to={`/events/${event.id}`}>
      <div
        onClick={onClick}
        className={`flex gap-3 p-3 rounded-xl border transition-all duration-150 cursor-pointer mb-2 ${isActive ? 'border-[#F97316] bg-[#FFF7ED]' : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm'}`}
      >
        <div className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: cat?.bg }}>
          {cat?.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider truncate" style={{ color: cat?.color }}>{cat?.label}</span>
            {event.isPromoted && <span className="text-xs bg-[#F97316] text-white px-1.5 py-0.5 rounded-full flex-shrink-0">⭐ Featured</span>}
          </div>
          <h3 className="font-bold text-[#0F172A] text-sm leading-tight truncate mt-0.5">{event.title}</h3>
          <p className="text-xs text-slate-500 truncate">{event.location.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs font-mono text-[#22D3EE]">{formatEventDate(event.date)} · {formatEventTime(event.date)}</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1"><Users size={10} />{event.attendees.length} going</span>
            <span className="text-xs text-slate-400 font-mono flex items-center gap-1"><MapPin size={10} />{dist}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function FilterPanel({ filters, onChange, eventCount, onClose }) {
  return (
    <div className="p-4">
      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search events..."
          value={filters.searchQuery}
          onChange={e => onChange({ ...filters, searchQuery: e.target.value })}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
        />
        {filters.searchQuery && (
          <button onClick={() => onChange({ ...filters, searchQuery: '' })} className="absolute right-3 top-1/2 -translate-y-1/2">
            <X size={14} className="text-slate-400" />
          </button>
        )}
      </div>

      {/* Radius */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1.5">
          <span className="font-semibold text-[#0F172A]">Radius</span>
          <span className="font-mono text-[#F97316] font-bold">{filters.radius} km</span>
        </div>
        <input
          type="range" min="1" max="25" value={filters.radius}
          onChange={e => onChange({ ...filters, radius: Number(e.target.value) })}
          className="w-full accent-[#F97316]"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-0.5">
          <span>1km</span><span>25km</span>
        </div>
      </div>

      {/* Categories */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-[#0F172A] mb-2">Categories</p>
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => {
                const next = filters.category.includes(cat.key)
                  ? filters.category.filter(k => k !== cat.key)
                  : [...filters.category, cat.key];
                onChange({ ...filters, category: next });
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 ${
                filters.category.includes(cat.key)
                  ? 'text-white border-transparent'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
              style={filters.category.includes(cat.key) ? { background: cat.color, borderColor: cat.color } : {}}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-[#0F172A] mb-2">Date</p>
        <select
          value={filters.date}
          onChange={e => onChange({ ...filters, date: e.target.value })}
          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#F97316] bg-white"
        >
          {DATE_OPTIONS.map(opt => <option key={opt.key} value={opt.key}>{opt.label}</option>)}
        </select>
      </div>

      {/* Result count & Clear */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100">
        <span className="text-sm font-mono text-slate-500">{eventCount} events found</span>
        <button
          onClick={() => onChange({ searchQuery: '', radius: 10, category: [], date: 'all' })}
          className="text-sm text-[#F97316] font-semibold hover:underline"
        >
          Clear all
        </button>
      </div>
    </div>
  );
}

export default function ExplorePage() {
  const { getEvents } = useEventsContext();
  const { location } = useGeolocation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ searchQuery: '', radius: 10, category: [], date: 'all' });
  const [activeEventId, setActiveEventId] = useState(null);
  const [flyTo, setFlyTo] = useState(null);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [bottomSheetExpanded, setBottomSheetExpanded] = useState(false);

  const filteredEvents = useMemo(() => getEvents(filters, location.lat, location.lng), [filters, location, getEvents]);

  const handleEventSelect = useCallback((id) => {
    const event = filteredEvents.find(e => e.id === id);
    if (event) {
      setActiveEventId(id);
      setFlyTo([event.location.lat, event.location.lng]);
    }
  }, [filteredEvents]);

  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex overflow-hidden pt-16">
        {/* Desktop Left Panel */}
        <div className="hidden lg:flex flex-col w-[380px] flex-shrink-0 border-r border-slate-100 bg-white">
          <div className="p-4 border-b border-slate-100">
            <h1 className="font-display text-lg font-bold text-[#0F172A]">Explore Events</h1>
          </div>
          <div className="overflow-y-auto flex-shrink-0 border-b border-slate-100">
            <FilterPanel filters={filters} onChange={setFilters} eventCount={filteredEvents.length} />
          </div>
          {/* Event list */}
          <div className="flex-1 overflow-y-auto p-3">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-5xl mb-4">🗺️</div>
                <h3 className="font-bold text-[#0F172A] mb-2">No events found</h3>
                <p className="text-sm text-slate-500">Try widening your radius or changing filters</p>
              </div>
            ) : (
              filteredEvents.map(event => (
                <EventListCard
                  key={event.id}
                  event={event}
                  userLat={location.lat}
                  userLng={location.lng}
                  isActive={activeEventId === event.id}
                  onClick={() => handleEventSelect(event.id)}
                />
              ))
            )}
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 relative">
          <EventMap
            events={filteredEvents}
            userLocation={location}
            flyTo={flyTo}
            activeEventId={activeEventId}
            onEventSelect={handleEventSelect}
          />
          {/* Floating create button */}
          <button
            onClick={() => navigate('/events/create')}
            className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-[#F97316] text-white px-4 py-2.5 rounded-xl font-semibold text-sm shadow-lg hover:bg-[#FB923C] transition-colors"
          >
            <Plus size={18} /> Create Event
          </button>
          {/* Mobile filter button */}
          <button
            onClick={() => setShowMobileFilter(true)}
            className="lg:hidden absolute top-4 left-4 z-10 flex items-center gap-2 bg-white text-[#0F172A] px-3 py-2 rounded-xl font-semibold text-sm shadow-md border border-slate-100"
          >
            <Filter size={16} /> Filters
            {(filters.category.length > 0 || filters.searchQuery) && (
              <span className="w-5 h-5 bg-[#F97316] text-white rounded-full text-xs flex items-center justify-center">
                {filters.category.length + (filters.searchQuery ? 1 : 0)}
              </span>
            )}
          </button>

          {/* Mobile bottom sheet */}
          <div className={`lg:hidden absolute bottom-0 left-0 right-0 z-10 bg-white rounded-t-2xl shadow-2xl transition-all duration-300 ${bottomSheetExpanded ? 'max-h-[70vh]' : 'max-h-32'}`}>
            <div className="drag-handle mt-3 cursor-pointer" onClick={() => setBottomSheetExpanded(!bottomSheetExpanded)} />
            <div className="px-4 pb-2 flex items-center justify-between">
              <span className="font-bold text-[#0F172A] text-sm">{filteredEvents.length} events nearby</span>
              <button onClick={() => setBottomSheetExpanded(!bottomSheetExpanded)} className="text-[#F97316] text-sm font-semibold">
                {bottomSheetExpanded ? 'Collapse' : 'See All'}
              </button>
            </div>
            {bottomSheetExpanded && (
              <div className="overflow-y-auto px-3 pb-6 max-h-[55vh]">
                {filteredEvents.map(event => (
                  <EventListCard
                    key={event.id}
                    event={event}
                    userLat={location.lat}
                    userLng={location.lng}
                    isActive={activeEventId === event.id}
                    onClick={() => handleEventSelect(event.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter modal */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex flex-col">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowMobileFilter(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="font-bold text-[#0F172A]">Filters</span>
              <button onClick={() => setShowMobileFilter(false)}><X size={20} /></button>
            </div>
            <FilterPanel filters={filters} onChange={setFilters} eventCount={filteredEvents.length} onClose={() => setShowMobileFilter(false)} />
            <div className="p-4"><button onClick={() => setShowMobileFilter(false)} className="w-full py-3 bg-[#F97316] text-white rounded-xl font-bold">Show {filteredEvents.length} Events</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
