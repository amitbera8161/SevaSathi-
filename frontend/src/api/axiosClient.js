// Centralized axios instance for all API calls.
// Every service in src/services should import `api` from here
// instead of creating its own axios instance.
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach auth token (if present) to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sevasathi_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle common error cases centrally (e.g. expired session)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sevasathi_token')
    }
    return Promise.reject(error)
  }
)

export default api
