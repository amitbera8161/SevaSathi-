// Single source of truth for backend route strings.
// Keeping them here means a URL only ever changes in one place.
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
  },
  BLOOD_NETWORK: {
    LIST: '/blood-network',
    REQUEST: '/blood-network/request',
    DONORS: '/blood-network/donors',
  },
  NGOS: {
    LIST: '/ngos',
    DETAIL: (id) => `/ngos/${id}`,
  },
  VOLUNTEERS: {
    LIST: '/volunteers',
    JOIN: '/volunteers/join',
  },
}
