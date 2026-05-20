import { useState, useCallback } from 'react';

const RSVP_KEY = 'localpulse_rsvps';

export function useRSVP() {
  const [rsvps, setRsvps] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(RSVP_KEY)) || [];
    } catch {
      return [];
    }
  });

  const isGoing = useCallback((eventId) => rsvps.includes(eventId), [rsvps]);

  const toggleRSVP = useCallback((eventId) => {
    setRsvps(prev => {
      const next = prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId];
      localStorage.setItem(RSVP_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { rsvps, isGoing, toggleRSVP };
}
