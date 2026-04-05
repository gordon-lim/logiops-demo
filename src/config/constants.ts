export const WAREHOUSE_REGIONS = ['us-east', 'us-west', 'eu-central', 'ap-south'] as const

export const DELIVERY_PRIORITIES = {
  standard: { label: 'Standard', maxDays: 7 },
  express: { label: 'Express', maxDays: 3 },
  overnight: { label: 'Overnight', maxDays: 1 },
} as const

export const PAGINATION_DEFAULT = 25
