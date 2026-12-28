import { useState, useEffect, useCallback } from 'react';
import { getSummary, getTimeline, getGeoHeatmap, getAttackerProfiles } from '../utils/api';

export function useAnalytics(refreshInterval = 15000) {
  const [summary, setSummary] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [geoPoints, setGeoPoints] = useState([]);
  const [attackerProfiles, setAttackerProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    try {
      const [sumRes, timeRes, geoRes, profRes] = await Promise.all([
        getSummary(),
        getTimeline(24),
        getGeoHeatmap(),
        getAttackerProfiles(20),
      ]);
      setSummary(sumRes.data);
      setTimeline(timeRes.data);
      setGeoPoints(geoRes.data);
      setAttackerProfiles(profRes.data);
      setError(null);
    } catch (e) {
      setError('Failed to fetch analytics. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, refreshInterval);
    return () => clearInterval(interval);
  }, [fetchAll, refreshInterval]);

  return { summary, timeline, geoPoints, attackerProfiles, loading, error, refresh: fetchAll };
}
