const API_URL = import.meta.env.VITE_API_URL || ''

async function request(path, options = {}) {
  const url = path.startsWith('http') ? path : `${API_URL}${path}`
  const res = await fetch(url, options)

  // 204 No Content
  if (res.status === 204) return null

  // read text first to avoid json() throwing on empty responses
  const text = await res.text()
  if (!text) {
    if (!res.ok) throw new Error(res.statusText || 'Request failed')
    return null
  }

  let data
  try {
    data = JSON.parse(text)
  } catch (e) {
    data = text
  }

  if (!res.ok) {
    const msg = data?.detail || data?.message || res.statusText || 'Request failed'
    throw new Error(msg)
  }

  return data
}

export function get(path, opts = {}) {
  return request(path, { method: 'GET', ...opts })
}

export function post(path, body, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) }
  return request(path, { method: 'POST', body: JSON.stringify(body), headers, ...opts })
}

export function put(path, body, opts = {}) {
  const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) }
  return request(path, { method: 'PUT', body: JSON.stringify(body), headers, ...opts })
}

export function del(path, opts = {}) {
  return request(path, { method: 'DELETE', ...opts })
}

export default { get, post, put, del }
