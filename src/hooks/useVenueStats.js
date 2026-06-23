import { useState, useEffect } from 'react';
import { API_ENDPOINTS } from '../config/api';
import { AYO_VENUE_STATS } from '../config/ayoSnapshot';

const CACHE_KEY = 'courtline_venue_stats';
const REFRESH_INTERVAL_MS = 60 * 60 * 1000; // 1 jam

const DEFAULT_STATS = { ...AYO_VENUE_STATS };

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.data ?? null;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, fetchedAt: Date.now() }));
  } catch {}
}

export default function useVenueStats() {
  const [stats, setStats] = useState(() => readCache() ?? DEFAULT_STATS);

  useEffect(() => {
    let active = true;

    const fetchStats = async () => {
      try {
        const res = await fetch(API_ENDPOINTS.venueStats);
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        setStats(data);
        writeCache(data);
      } catch {
        // Tetap gunakan data terakhir dari state / cache
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, REFRESH_INTERVAL_MS);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return stats;
}
