import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';
import { getCategoryByKey } from '../../utils/categories';
import { formatEventDate, formatEventTime } from '../../utils/formatDate';

// Custom orange teardrop SVG pin
function createPin(color = '#F97316', active = false) {
  const scale = active ? 1.3 : 1;
  const size = Math.round(32 * scale);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round(44 * scale)}" viewBox="0 0 32 44">
    <path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 28 16 28s16-17 16-28C32 7.163 24.837 0 16 0z" fill="${color}" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.3))"/>
    <circle cx="16" cy="16" r="7" fill="white"/>
  </svg>`;
  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [size, Math.round(44 * scale)],
    iconAnchor: [size / 2, Math.round(44 * scale)],
    popupAnchor: [0, -Math.round(44 * scale)],
  });
}

// User location blue pulsing dot
const userLocationIcon = L.divIcon({
  html: `<div style="width:16px;height:16px;border-radius:50%;background:#22D3EE;border:3px solid white;box-shadow:0 0 0 4px rgba(34,211,238,0.3);animation:pulse-dot 2s ease-in-out infinite"></div>`,
  className: '',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

function FlyTo({ position, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, zoom || map.getZoom(), { duration: 1 });
  }, [position, zoom, map]);
  return null;
}

export default function EventMap({ events = [], userLocation, flyTo, activeEventId, onEventSelect }) {
  const navigate = useNavigate();
  const center = userLocation ? [userLocation.lat, userLocation.lng] : [6.4281, 3.4219];

  return (
    <MapContainer
      center={center}
      zoom={13}
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <ZoomControl position="bottomright" />

      {flyTo && <FlyTo position={flyTo} zoom={15} />}

      {/* User location dot */}
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userLocationIcon}>
          <Popup>
            <div className="text-center p-1">
              <p className="text-sm font-bold text-[#0F172A]">📍 You are here</p>
            </div>
          </Popup>
        </Marker>
      )}

      {/* Event pins */}
      {events.map(event => {
        const cat = getCategoryByKey(event.category);
        const isActive = event.id === activeEventId;
        const icon = createPin(isActive ? '#0F172A' : '#F97316', isActive);

        return (
          <Marker
            key={event.id}
            position={[event.location.lat, event.location.lng]}
            icon={icon}
            eventHandlers={{
              click: () => onEventSelect && onEventSelect(event.id),
            }}
          >
            <Popup>
              <div className="w-56 p-0 overflow-hidden">
                <div className="h-16 flex items-center justify-center text-3xl" style={{ background: cat.bg }}>
                  {cat.emoji}
                </div>
                <div className="p-3">
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: cat.color }}>{cat.label}</span>
                  <h3 className="font-bold text-sm text-[#0F172A] mt-0.5 mb-1">{event.title}</h3>
                  <p className="text-xs text-slate-500 font-mono mb-2">
                    {formatEventDate(event.date)} · {formatEventTime(event.date)}
                  </p>
                  <p className="text-xs text-slate-500 mb-3">{event.location.name}</p>
                  <button
                    onClick={() => navigate(`/events/${event.id}`)}
                    className="w-full py-1.5 bg-[#F97316] text-white text-xs font-bold rounded-lg hover:bg-[#FB923C] transition-colors"
                  >
                    View Event →
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
