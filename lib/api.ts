const API_URL = (process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'development' ? 'http://localhost:8000' : '')).replace(/\/$/, '')
const TOKEN_KEY = 'careerpath:access-token'

export type ApiUser = {
  id: number
  name: string
  email: string
  role: 'student' | 'invigilator'
  institution: string
  class_name: string
  roll_no: string
}

export function getToken() {
  return typeof window === 'undefined' ? null : window.localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null) {
  if (typeof window === 'undefined') return
  if (token) window.localStorage.setItem(TOKEN_KEY, token)
  else window.localStorage.removeItem(TOKEN_KEY)
}

export async function api<T>(path: string, options: RequestInit = {}, authenticated = true): Promise<T> {
  if (!API_URL) throw new Error('CareerPath API is not configured. Set NEXT_PUBLIC_API_URL in the Vercel project settings.')
  const token = authenticated ? getToken() : null
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    cache: 'no-store',
  })
  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    const detail = body?.detail
    throw new Error(typeof detail === 'string' ? detail : `Request failed (${response.status})`)
  }
  return body as T
}

export function apiUserToProfile(user: ApiUser) {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    institution: user.institution,
    className: user.class_name,
    rollNo: user.roll_no || undefined,
  }
}
