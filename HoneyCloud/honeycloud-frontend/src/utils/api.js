import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_BASE}/api/v1`,
  timeout: 10000,
});

// ATTACKS
export const getAttacks = (params = {}) => api.get('/attacks/', { params });

// INCIDENTS
export const getIncidents = (params = {}) => api.get('/incidents/', { params });
export const updateIncidentStatus = (id, status) =>
  api.patch(`/incidents/${id}/status`, null, { params: { status } });
export const deleteIncident = (id) => api.delete(`/incidents/${id}`);

// ANALYTICS
export const getSummary = () => api.get('/analytics/summary');
export const getTimeline = (hours = 24) => api.get('/analytics/timeline', { params: { hours } });
export const getGeoHeatmap = () => api.get('/analytics/geo_heatmap');
export const getAttackerProfiles = (limit = 20) =>
  api.get('/analytics/attacker_profiles', { params: { limit } });

export default api;