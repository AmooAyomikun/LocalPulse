import { createContext, useContext, useState, useCallback } from 'react';
import { events as initialEvents } from '../data/mockData';
import { calcDistance } from '../utils/distanceCalc';
import { isToday, isTomorrow, isThisWeek, parseISO, isWeekend } from 'date-fns';

const EventsContext = createContext(null);

export function EventsProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  const getEvents = useCallback((filters = {}, userLat = 6.4281, userLng = 3.4219) => {
    let result = [...events];

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(e =>
        e.title.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.location.name.toLowerCase().includes(q)
      );
    }

    if (filters.category && filters.category.length > 0) {
      result = result.filter(e => filters.category.includes(e.category));
    }

    if (filters.radius) {
      result = result.filter(e => {
        const d = calcDistance(userLat, userLng, e.location.lat, e.location.lng);
        return d <= filters.radius;
      });
    }

    if (filters.date && filters.date !== 'all') {
      result = result.filter(e => {
        const d = parseISO(e.date);
        if (filters.date === 'today') return isToday(d);
        if (filters.date === 'tomorrow') return isTomorrow(d);
        if (filters.date === 'weekend') return isWeekend(d);
        if (filters.date === 'week') return isThisWeek(d);
        return true;
      });
    }

    return result.map(e => ({
      ...e,
      distance: calcDistance(userLat, userLng, e.location.lat, e.location.lng),
    }));
  }, [events]);

  const getEventById = useCallback((id) => {
    return events.find(e => e.id === id) || null;
  }, [events]);

  const createEvent = useCallback((data) => {
    const newEvent = {
      id: `evt_${Date.now()}`,
      ...data,
      attendees: [],
      views: 0,
      shares: 0,
      isPromoted: false,
      status: 'live',
      createdAt: new Date().toISOString(),
    };
    setEvents(prev => [newEvent, ...prev]);
    return newEvent;
  }, []);

  const updateEvent = useCallback((id, updates) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const getEventsByOrganizer = useCallback((userId) => {
    return events.filter(e => e.organizer.id === userId);
  }, [events]);

  const toggleRSVP = useCallback((eventId, userId) => {
    setEvents(prev => prev.map(e => {
      if (e.id !== eventId) return e;
      const isGoing = e.attendees.includes(userId);
      return {
        ...e,
        attendees: isGoing
          ? e.attendees.filter(id => id !== userId)
          : [...e.attendees, userId],
      };
    }));
  }, []);

  return (
    <EventsContext.Provider value={{
      events, getEvents, getEventById, createEvent, updateEvent,
      deleteEvent, getEventsByOrganizer, toggleRSVP,
    }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEventsContext() {
  const ctx = useContext(EventsContext);
  if (!ctx) throw new Error('useEventsContext must be used within EventsProvider');
  return ctx;
}

export default EventsContext;
