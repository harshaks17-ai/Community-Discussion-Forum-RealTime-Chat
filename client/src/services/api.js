import axios from 'axios';

function defaultApiUrl() {
  if (typeof window === 'undefined') return 'http://localhost:5000/api';
  const hostname = window.location.hostname || 'localhost';
  return `http://${hostname}:5000/api`;
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultApiUrl(),
  timeout: 10000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pulseforum_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function apiError(error) {
  if (error.code === 'ERR_NETWORK') {
    return 'Cannot reach the backend API. Make sure the server is running on port 5000 and MongoDB is started.';
  }
  if (error.code === 'ECONNABORTED') {
    return 'The backend took too long to respond. Check the server terminal and MongoDB connection.';
  }
  return error.response?.data?.message || error.message || 'Something went wrong';
}
