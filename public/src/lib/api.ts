const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

export function getApiUrl(path: string) {
  if (!path) {
    return API_BASE_URL || '/'
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}

export function getAssetUrl(path: string | null | undefined) {
  if (!path) {
    return ''
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }

  return path.startsWith('/') ? path : `/${path}`
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(getApiUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || 'حدث خطأ غير متوقع')
  }

  return response.json() as Promise<T>
}

export async function loginAdmin(email: string, password: string) {
  return request<{ ok: boolean; message?: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export async function updateAdminCredentials(payload: { email: string; password: string }) {
  return request<{ ok: boolean; message?: string; email?: string }>('/api/auth/credentials', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function fetchProducts() {
  return request<Array<{
    id: number
    name: string
    price: string
    material: string
    colors: string
    sizes: string
    description: string
    image_url: string
  }>>('/api/products')
}

export async function createProduct(payload: Record<string, string>) {
  return request('/api/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function uploadProductImage(imageBase64: string, name: string) {
  return request<{ url: string }>('/api/products/upload', {
    method: 'POST',
    body: JSON.stringify({ imageBase64, name }),
  })
}

export async function updateProduct(id: number, payload: Record<string, string>) {
  return request(`/api/products/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteProduct(id: number) {
  return request(`/api/products/${id}`, {
    method: 'DELETE',
  })
}

export async function fetchCategories() {
  return request<Array<{ id: number; name: string; description: string; image_url?: string; options?: string[] }>>('/api/categories')
}

export async function createCategory(payload: Record<string, string>) {
  return request('/api/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateCategory(id: number, payload: Record<string, string>) {
  return request(`/api/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteCategory(id: number) {
  return request(`/api/categories/${id}`, {
    method: 'DELETE',
  })
}

export async function fetchOrders() {
  return request<Array<{ id: number; customer: string; item: string; total: string; status: string; phone: string; notes?: string }>>('/api/orders')
}

export async function createOrder(payload: Record<string, string>) {
  return request<{ id: number; customer: string; item: string; total: string; status: string; phone: string; notes?: string }>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateOrder(id: number, payload: Record<string, string>) {
  return request(`/api/orders/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function fetchContactSettings() {
  return request<Record<string, string>>('/api/contact-settings')
}

export async function fetchCustomizationOptions() {
  return request<{ sizes: string[]; colors: string[]; fabrics: string[] }>('/api/customization-options')
}

export async function updateCustomizationOptions(payload: { sizes: string[]; colors: string[]; fabrics: string[] }) {
  return request<{ sizes: string[]; colors: string[]; fabrics: string[] }>('/api/customization-options', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function updateContactSettings(payload: Record<string, string>) {
  return request<Record<string, string>>('/api/contact-settings', {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}
