import { API_URL, authHeaders, getImageUrl } from './config'

function formatItem(item) {
  return {
    ...item,
    id: Number(item.id),
    price: Number(item.price),
    oldPrice: item.old_price ? Number(item.old_price) : null,
    old_price: undefined,
    stock: Number(item.stock ?? 0),
    featured: Boolean(Number(item.featured)),
    sizes: Array.isArray(item.sizes) ? item.sizes : JSON.parse(item.sizes || '[]'),
    colors: Array.isArray(item.colors) ? item.colors : JSON.parse(item.colors || '[]'),
    image: getImageUrl(item.image),
  }
}

export async function fetchItems() {
  const res = await fetch(`${API_URL}/items/list.php`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data.map(formatItem)
}

export async function fetchItem(id) {
  const res = await fetch(`${API_URL}/items/get.php?id=${id}`)
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return formatItem(data)
}

export async function createItem(formData) {
  const res = await fetch(`${API_URL}/items/create.php`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return formatItem(data.item)
}

export async function updateItem(id, formData) {
  formData.append('id', id)
  const res = await fetch(`${API_URL}/items/update.php`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return formatItem(data.item)
}

export async function deleteItem(id) {
  const res = await fetch(`${API_URL}/items/delete.php?id=${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}
