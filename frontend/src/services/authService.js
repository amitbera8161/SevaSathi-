// Business-logic layer for authentication.
// Pages/components call these functions instead of talking to axios directly.
import api from '../api/axiosClient.js'
import { ENDPOINTS } from '../api/endpoints.js'

export async function loginUser(email, password) {
  const { data } = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password })
  return data // expected shape: { user, token }
}

export async function registerUser(payload) {
  const { data } = await api.post(ENDPOINTS.AUTH.REGISTER, payload)
  return data
}

export async function fetchCurrentUser() {
  const { data } = await api.get(ENDPOINTS.AUTH.ME)
  return data
}

export function logoutUser() {
  localStorage.removeItem('sevasathi_user')
  localStorage.removeItem('sevasathi_token')
}
