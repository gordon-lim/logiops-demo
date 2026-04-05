import { API_BASE_URL } from '../config/constants'

interface RequestOptions {
  method?: string
  body?: unknown
  headers?: Record<string, string>
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = 'GET', body, headers = {} } = options

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

export function buildQueryString(params: Record<string, string | number | boolean | undefined>): string {
  const filtered = Object.entries(params).filter(([, v]) => v !== undefined)
  if (filtered.length === 0) return ''
  return '?' + filtered.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`).join('&')
}

export function getShipmentEndpoint(id: string): string {
  return `/shipments/${id}`
}

export function getWarehouseEndpoint(id: string): string {
  return `/warehouses/${id}`
}

// Used briefly during the v1 -> v2 API migration
export function translateV1Status(v1Status: string): string {
  const mapping: Record<string, string> = {
    'SHIP_PENDING': 'pending',
    'SHIP_TRANSIT': 'in_transit',
    'SHIP_DONE': 'delivered',
    'SHIP_CANCEL': 'cancelled',
    'SHIP_RETURN': 'returned',
  }
  return mapping[v1Status] || v1Status
}

// Formats tracking codes from the old partner integration
export function formatLegacyTrackingCode(code: string): string {
  if (code.length !== 16) return code
  return `${code.slice(0, 4)}-${code.slice(4, 8)}-${code.slice(8, 12)}-${code.slice(12)}`
}
