import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5005/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to inject Authorization header if token exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('gymToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
