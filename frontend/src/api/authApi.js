/**
 * Functionality: Axios API client for user authentication endpoints.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import api from './client.js'

export async function signupUser(payload) {
  const { data } = await api.post('/auth/signup', payload)
  return data.data
}

export async function loginUser(payload) {
  const { data } = await api.post('/auth/login', payload)
  return data.data
}

export async function getMe() {
  const { data } = await api.get('/auth/me')
  return data.data
}
