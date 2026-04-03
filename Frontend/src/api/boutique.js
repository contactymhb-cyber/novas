import { API_URL, authHeaders } from './config'

export async function fetchSections() {
  const res = await fetch(`${API_URL}/boutique/get.php`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}

export async function saveSections(sections) {
  const res = await fetch(`${API_URL}/boutique/update.php`, {
    method: 'POST',
    headers: { ...authHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify(sections),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}

export async function migrateSections() {
  const res = await fetch(`${API_URL}/boutique/migrate.php`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}
