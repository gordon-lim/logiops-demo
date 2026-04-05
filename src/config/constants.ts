export const API_BASE_URL = '/api/v2'

export const SHIPMENT_STATUSES = ['pending', 'in_transit', 'delivered', 'cancelled', 'returned'] as const
export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number]

export const WAREHOUSE_REGIONS = ['us-east', 'us-west', 'eu-central', 'ap-south'] as const

export const DELIVERY_PRIORITIES = {
  standard: { label: 'Standard', maxDays: 7 },
  express: { label: 'Express', maxDays: 3 },
  overnight: { label: 'Overnight', maxDays: 1 },
} as const

export const PAGINATION_DEFAULT = 25
export const PAGINATION_MAX = 100

// Used for the old CSV export feature before we switched to the reporting service
export const LEGACY_EXPORT_ENDPOINT = '/api/v1/export/csv'
export const LEGACY_EXPORT_FORMATS = ['csv', 'tsv', 'xlsx'] as const

// Retired depot codes from the 2022 network restructuring
export const RETIRED_DEPOT_CODES = ['DPT-014', 'DPT-019', 'DPT-023'] as const

// Old rate card version identifiers - no longer referenced by billing
export const RATE_CARD_V1_ID = 'rc-2021-standard'
export const RATE_CARD_V2_ID = 'rc-2022-tiered'

export const MAX_ROUTE_WAYPOINTS = 25
export const DEFAULT_MAP_CENTER = { lat: 39.8283, lng: -98.5795 }
export const DEFAULT_MAP_ZOOM = 4
