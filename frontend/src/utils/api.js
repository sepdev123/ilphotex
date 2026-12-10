import axios from 'axios';
import { API_URL } from '../config/environment';

// Rate limiting queue
let requestQueue = [];
let isRefreshing = false;

// Base API instance with security defaults
const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

// Request interceptor — attach auth token and CSRF token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('ilp_token');
    const csrfToken = localStorage.getItem('ilp_csrf');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }

    // Add timestamp to prevent caching of sensitive requests
    if (config.method === 'get') {
      config.params = { ...config.params, _t: Date.now() };
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle auth errors and rate limiting
api.interceptors.response.use(
  (response) => {
    // Validate response content type
    const contentType = response.headers['content-type'];
    if (contentType && !contentType.includes('application/json')) {
      return Promise.reject(new Error('Invalid response type'));
    }
    return response;
  },
  (error) => {
    // Handle rate limiting (429)
    if (error.response?.status === 429) {
      const retryAfter = error.response.headers['retry-after'] || 60;
      console.warn(`Rate limited. Retry after ${retryAfter}s`);
    }

    // Handle unauthorized (401)
    const requestPath = error.config?.url?.split('?')[0];
    const isLoginRequest = requestPath === '/auth/login';
    if (error.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem('ilp_user');
      localStorage.removeItem('ilp_token');
      localStorage.removeItem('ilp_last_activity');
      localStorage.removeItem('ilp_csrf');
      window.location.href = '/login';
    }

    // Handle forbidden (403)
    if (error.response?.status === 403) {
      console.warn('Access forbidden - insufficient permissions');
    }

    // Handle server errors (500)
    if (error.response?.status >= 500) {
      console.error('Server error occurred');
    }

    return Promise.reject(error);
  }
);

// Sanitize request data to prevent XSS
api.interceptors.request.use((config) => {
  if (config.data && typeof config.data === 'object' && !(config.data instanceof FormData)) {
    config.data = sanitizeObject(config.data);
  }
  return config;
});

// Recursive object sanitizer
function sanitizeObject(obj) {
  const sanitized = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = value
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;');
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export default api;
