import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9900';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (user) => api.post('/auth/register', user),
};

export const doctorService = {
  getAll: () => api.get('/doctors'),
  getById: (id) => api.get(`/doctors/${id}`),
  getTopRated: () => api.get('/doctors/top-rated'),
  recommend: (symptom) => api.get(`/doctors/recommend?symptom=${symptom}`),
};

export const appointmentService = {
  book: (appointment) => api.post('/appointments/book', appointment),
  getByPatientId: (id) => api.get(`/appointments/${id}`),
};

export const queueService = {
  getStatus: (doctorId) => api.get(`/queue/${doctorId}`),
};

export const reviewService = {
  add: (review) => api.post('/reviews', review),
  getByDoctorId: (id) => api.get(`/reviews/${id}`),
};

export const adminService = {
  getStats: () => api.get('/admin/dashboard'),
};

export default api;
