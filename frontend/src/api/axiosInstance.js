// src/api/axiosInstance.js
// Purpose: A single, centralized Axios instance for the whole app.
// Why? Instead of writing the base URL and auth header logic in every
// component, we configure it ONCE here and reuse it everywhere.

import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api', 
});

// REQUEST INTERCEPTOR: runs before every request is sent.
// Automatically attaches the JWT token (if it exists) to the Authorization header.
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR: runs when a response comes back.
// If the token is invalid/expired (401), auto-logout the user.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
