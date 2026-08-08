import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const calculateEstimate = (payload) => api.post('/estimates/calculate', payload).then((r) => r.data);

export const parsePrompt = (prompt) => api.post('/estimates/parse-prompt', { prompt }).then((r) => r.data);

export const saveEstimate = (payload) => api.post('/estimates', payload).then((r) => r.data);

export const getEstimates = () => api.get('/estimates').then((r) => r.data);

export const getEstimate = (id) => api.get(`/estimates/${id}`).then((r) => r.data);

export const deleteEstimate = (id) => api.delete(`/estimates/${id}`).then((r) => r.data);

export default api;
