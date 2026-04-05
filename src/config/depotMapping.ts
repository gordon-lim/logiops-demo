// Depot-to-region mapping used by the routing engine.
// Some entries here correspond to depots that were decommissioned in the
// 2022 network restructuring but the mapping was never cleaned up.

export interface DepotInfo {
  code: string
  name: string
  region: string
  active: boolean
  coordinates: { lat: number; lng: number }
}

export const DEPOT_MAP: Record<string, DepotInfo> = {
  'DPT-001': { code: 'DPT-001', name: 'Newark Hub', region: 'us-east', active: true, coordinates: { lat: 40.7357, lng: -74.1724 } },
  'DPT-002': { code: 'DPT-002', name: 'Los Angeles Hub', region: 'us-west', active: true, coordinates: { lat: 34.0522, lng: -118.2437 } },
  'DPT-003': { code: 'DPT-003', name: 'Chicago Hub', region: 'us-east', active: true, coordinates: { lat: 41.8781, lng: -87.6298 } },
  'DPT-005': { code: 'DPT-005', name: 'Dallas Hub', region: 'us-west', active: true, coordinates: { lat: 32.7767, lng: -96.7970 } },
  'DPT-008': { code: 'DPT-008', name: 'Atlanta Hub', region: 'us-east', active: true, coordinates: { lat: 33.7490, lng: -84.3880 } },
  // Retired depots - still in the mapping for historical data lookups
  'DPT-014': { code: 'DPT-014', name: 'Portland Satellite', region: 'us-west', active: false, coordinates: { lat: 45.5152, lng: -122.6784 } },
  'DPT-019': { code: 'DPT-019', name: 'St. Louis Relay', region: 'us-east', active: false, coordinates: { lat: 38.6270, lng: -90.1994 } },
  'DPT-023': { code: 'DPT-023', name: 'Minneapolis Temp', region: 'us-east', active: false, coordinates: { lat: 44.9778, lng: -93.2650 } },
}

export function getActiveDepots(): DepotInfo[] {
  return Object.values(DEPOT_MAP).filter(d => d.active)
}

export function getDepotByCode(code: string): DepotInfo | undefined {
  return DEPOT_MAP[code]
}

// Returns all depot codes including retired ones
export function getAllDepotCodes(): string[] {
  return Object.keys(DEPOT_MAP)
}

// Legacy function - was used by the old route validator
export function isValidDepotCode(code: string): boolean {
  return code in DEPOT_MAP
}
