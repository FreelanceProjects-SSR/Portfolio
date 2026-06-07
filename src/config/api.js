const defaultBackendBaseUrl = import.meta.env.DEV ? 'http://localhost:4000' : '/_/backend';

export const BACKEND_BASE_URL = (import.meta.env.VITE_BACKEND_BASE_URL || defaultBackendBaseUrl).replace(/\/$/, '');

export const CONTACT_API_URL = `${BACKEND_BASE_URL}/api/contact`;
export const HEALTH_API_URL = `${BACKEND_BASE_URL}/api/health`;
