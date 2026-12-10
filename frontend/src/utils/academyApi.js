import axios from 'axios';
import { API_URL } from '../config/environment';

const academyApi = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

academyApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('academy_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (config.method === 'get') {
    config.params = { ...config.params, _t: Date.now() };
  }
  return config;
});

export default academyApi;
