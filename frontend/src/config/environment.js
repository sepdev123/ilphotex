const rawApiUrl = (import.meta.env.VITE_API_URL || '/api').trim();

export const API_URL = rawApiUrl.replace(/\/+$/, '') || '/api';
export const API_ROOT = API_URL.replace(/\/api$/, '');
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://ilphotex.co.rw').trim().replace(/\/+$/, '');
