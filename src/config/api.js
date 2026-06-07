const defaultBackendBaseUrl = import.meta.env.DEV ? 'http://localhost:4000' : '/_/backend';
const configuredBackendBaseUrl = import.meta.env.VITE_BACKEND_BASE_URL || '';
const isLocalBackendUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i.test(configuredBackendBaseUrl);

export const BACKEND_BASE_URL = (
  import.meta.env.PROD && isLocalBackendUrl ? defaultBackendBaseUrl : configuredBackendBaseUrl || defaultBackendBaseUrl
).replace(/\/$/, '');

export const CONTACT_API_URL = `${BACKEND_BASE_URL}/api/contact`;
export const HEALTH_API_URL = `${BACKEND_BASE_URL}/api/health`;
