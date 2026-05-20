import { useState, useEffect } from 'react';

const DEFAULT_LAT = 6.4281;
const DEFAULT_LNG = 3.4219;

export function useGeolocation() {
  const [location, setLocation] = useState({ lat: DEFAULT_LAT, lng: DEFAULT_LNG });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      setLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoading(false);
      },
      () => {
        setLocation({ lat: DEFAULT_LAT, lng: DEFAULT_LNG });
        setError('Location access denied — using Lagos Island default');
        setLoading(false);
      },
      { timeout: 5000 }
    );
  }, []);

  return { location, error, loading };
}
