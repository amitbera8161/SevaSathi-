import api from '../api/axiosClient.js'
import { ENDPOINTS } from '../api/endpoints.js'

export async function fetchBloodRequests() {
  const { data } = await api.get(ENDPOINTS.BLOOD_NETWORK.LIST)
  return data
}

export async function createBloodRequest(payload) {
  const { data } = await api.post(ENDPOINTS.BLOOD_NETWORK.REQUEST, payload)
  return data
}

export async function fetchDonors(bloodGroup) {
  const { data } = await api.get(ENDPOINTS.BLOOD_NETWORK.DONORS, {
    params: { bloodGroup },
  })
  return data
}
