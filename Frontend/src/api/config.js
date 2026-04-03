export const API_URL = 'http://localhost/NovaX/api'
export const ASSETS_URL = 'http://localhost/NovaX/assets'

export function getToken() {
  return localStorage.getItem('novax_token')
}

export function setToken(token) {
  localStorage.setItem('novax_token', token)
}

export function removeToken() {
  localStorage.removeItem('novax_token')
}

export function authHeaders() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

export function getImageUrl(image) {
  if (!image) return null
  if (image.startsWith('http')) return image
  return `${ASSETS_URL}/items/${image}`
}
