export const API_BASE = (import.meta.env.VITE_API_BASE || '/api').replace(/\/$/, '');

export const API_ENDPOINTS = {
  venueStats: `${API_BASE}/venue_stats`,
  reviews: `${API_BASE}/reviews`,
  comments: `${API_BASE}/comments`,
  feedback: `${API_BASE}/feedback`,
};

export const PRODUCTION_API = 'https://courtline.malikfajar.me/api';
