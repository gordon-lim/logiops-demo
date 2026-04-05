// Delivery zone configuration for rate calculation.
// Zone definitions were updated in 2024 but some old zone IDs remain.

export interface DeliveryZone {
  id: string
  name: string
  states: string[]
  surcharge: number
}

export const DELIVERY_ZONES: DeliveryZone[] = [
  { id: 'zone-east', name: 'Eastern Seaboard', states: ['NY', 'NJ', 'PA', 'CT', 'MA', 'MD', 'VA'], surcharge: 0 },
  { id: 'zone-west', name: 'West Coast', states: ['CA', 'OR', 'WA'], surcharge: 2.50 },
  { id: 'zone-central', name: 'Central', states: ['IL', 'OH', 'MI', 'IN', 'MN', 'WI'], surcharge: 1.00 },
  { id: 'zone-south', name: 'Southern', states: ['TX', 'FL', 'GA', 'NC', 'SC', 'AL', 'LA'], surcharge: 1.50 },
  { id: 'zone-mountain', name: 'Mountain', states: ['CO', 'AZ', 'NM', 'UT', 'MT'], surcharge: 3.00 },
]

// Old zone IDs from the pre-2024 system - kept for backward compatibility
export const LEGACY_ZONE_IDS = ['Z1-EAST', 'Z2-WEST', 'Z3-CENT', 'Z4-SOUTH'] as const

export function getZoneForState(state: string): DeliveryZone | undefined {
  return DELIVERY_ZONES.find(zone => zone.states.includes(state))
}

export function calculateZoneSurcharge(state: string): number {
  const zone = getZoneForState(state)
  return zone?.surcharge ?? 5.00
}

// Legacy zone lookup - maps old IDs to new ones
export function translateLegacyZoneId(legacyId: string): string | null {
  const mapping: Record<string, string> = {
    'Z1-EAST': 'zone-east',
    'Z2-WEST': 'zone-west',
    'Z3-CENT': 'zone-central',
    'Z4-SOUTH': 'zone-south',
  }
  return mapping[legacyId] ?? null
}
