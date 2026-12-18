import axios from 'axios';
const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use(c => { const t = localStorage.getItem('token'); if (t) c.headers.Authorization = `Bearer ${t}`; return c; });
api.interceptors.response.use(r => r, e => {
  if (e.response?.status === 401 && localStorage.getItem('token')) { localStorage.removeItem('token'); location.href = '/login'; }
  return Promise.reject(e);
});
// Turns an API error into { message, fields: { fieldName: message } } for forms
export const parseError = e => ({
  message: e.response?.data?.message || 'Network error. Is the server running?',
  fields: Object.fromEntries((e.response?.data?.errors || []).map(x => [x.field, x.message])),
});
export default api;
