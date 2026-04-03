import { API_URL, authHeaders } from './config'

export async function createOrder(items, shippingAddress) {
  const res = await fetch(`${API_URL}/orders/create.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ items, shipping_address: shippingAddress }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data.order
}

export async function fetchOrders(all = false) {
  const url = all ? `${API_URL}/orders/list.php?all=1` : `${API_URL}/orders/list.php`
  const res = await fetch(url, { headers: authHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}

export async function fetchOrder(id) {
  const res = await fetch(`${API_URL}/orders/get.php?id=${id}`, {
    headers: authHeaders(),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}

export async function updateOrderStatus(id, status) {
  const res = await fetch(`${API_URL}/orders/update-status.php`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ id, status }),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Erreur')
  return data
}
