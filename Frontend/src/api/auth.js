import { API_URL, authHeaders, setToken, removeToken } from './config'

export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/auth/login.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur de connexion')
  setToken(data.token)
  return data.user
}

export async function registerUser({ email, password, prenom, nom, adresse, ville, code_postal, telephone }) {
  const res = await fetch(`${API_URL}/auth/register.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, prenom, nom, adresse, ville, code_postal, telephone }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur lors de l\'inscription')
  setToken(data.token)
  return data.user
}

export async function getProfile() {
  try {
    const res = await fetch(`${API_URL}/auth/me.php`, {
      headers: authHeaders(),
    })
    if (res.status === 401) {
      removeToken()
      return null
    }
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

export function logoutUser() {
  removeToken()
}
