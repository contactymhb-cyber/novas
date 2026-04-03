import { API_URL, authHeaders } from './config'

export async function fetchStats() {
  const res = await fetch(`${API_URL}/stats/get.php`, {
    headers: authHeaders(),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}
