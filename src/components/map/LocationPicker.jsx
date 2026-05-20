import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

const pinIcon = L.divIcon({
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="44" viewBox="0 0 32 44"><path d="M16 0C7.163 0 0 7.163 0 16c0 11 16 28 16 28s16-17 16-28C32 7.163 24.837 0 16 0z" fill="#F97316"/><circle cx="16" cy="16" r="7" fill="white"/></svg>`,
  className: '', iconSize: [32, 44], iconAnchor: [16, 44],
});

function ClickHandler({ onPick }) {
  useMapEvents({ click: (e) => onPick(e.latlng.lat, e.latlng.lng) });
  return null;
}

export default function LocationPicker({ value, onChange, center = [6.4281, 3.4219] }) {
  return (
    <div>
      <p className="text-sm text-slate-500 mb-2">Click on the map to set the event location</p>
      <div className="h-56 rounded-xl overflow-hidden border border-slate-200">
        <MapContainer center={center} zoom={13} zoomControl={false} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <ClickHandler onPick={onChange} />
          {value && <Marker position={[value.lat, value.lng]} icon={pinIcon} />}
        </MapContainer>
      </div>
      {value && (
        <p className="text-xs text-slate-500 mt-1 font-mono">
          Lat: {value.lat.toFixed(4)}, Lng: {value.lng.toFixed(4)}
        </p>
      )}
    </div>
  );
}
