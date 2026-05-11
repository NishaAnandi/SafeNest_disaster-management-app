import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('safenest-token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile')
};

export const userAPI = {
  createIDCard: (data) => api.post('/users/idcard', data),
  getIDCard: () => api.get('/users/idcard'),
  updateIDCard: (data) => api.put('/users/idcard', data),
  // ADDED: Weather Call
  getWeather: (city) => api.get(`/weather/${city}`)
};

export const resourceAPI = {
  create: (data) => api.post('/resources', data),
  getAll: () => api.get('/resources'),
  getMyRequests: () => api.get('/resources/my-requests'),
  fulfill: (id) => api.put(`/resources/${id}/fulfill`)
};

export const volunteerAPI = {
  register: (formData) => api.post('/volunteers/register', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: (params) => api.get('/volunteers', { params }),
  getById: (id) => api.get(`/volunteers/${id}`),
  checkStatus: () => api.get('/volunteers/check')
};

export default api;