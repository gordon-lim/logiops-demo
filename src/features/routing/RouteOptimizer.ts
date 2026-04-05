// Route optimization utilities.
// The core optimization runs server-side now, but these helpers
// are still used for client-side preview calculations.

import { MAX_ROUTE_WAYPOINTS } from '../../config/constants'

interface Waypoint {
  lat: number
  lng: number
  label: string
}

export function validateRoute(waypoints: Waypoint[]): { valid: boolean; error?: string } {
  if (waypoints.length < 2) {
    return { valid: false, error: 'Route must have at least 2 waypoints' }
  }
  if (waypoints.length > MAX_ROUTE_WAYPOINTS) {
    return { valid: false, error: `Route cannot exceed ${MAX_ROUTE_WAYPOINTS} waypoints` }
  }
  return { valid: true }
}

export function estimateDistance(a: Waypoint, b: Waypoint): number {
  const R = 6371
  const dLat = (b.lat - a.lat) * Math.PI / 180
  const dLng = (b.lng - a.lng) * Math.PI / 180
  const sinLat = Math.sin(dLat / 2)
  const sinLng = Math.sin(dLng / 2)
  const calc = sinLat * sinLat +
    Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * sinLng * sinLng
  return R * 2 * Math.atan2(Math.sqrt(calc), Math.sqrt(1 - calc))
}

export function estimateTotalDistance(waypoints: Waypoint[]): number {
  let total = 0
  for (let i = 0; i < waypoints.length - 1; i++) {
    total += estimateDistance(waypoints[i], waypoints[i + 1])
  }
  return total
}

// Simple nearest-neighbor for client-side preview
export function optimizeRouteOrder(waypoints: Waypoint[]): Waypoint[] {
  if (waypoints.length <= 2) return waypoints

  const start = waypoints[0]
  const remaining = [...waypoints.slice(1)]
  const ordered = [start]

  while (remaining.length > 0) {
    const current = ordered[ordered.length - 1]
    let nearestIdx = 0
    let nearestDist = Infinity

    for (let i = 0; i < remaining.length; i++) {
      const dist = estimateDistance(current, remaining[i])
      if (dist < nearestDist) {
        nearestDist = dist
        nearestIdx = i
      }
    }

    ordered.push(remaining.splice(nearestIdx, 1)[0])
  }

  return ordered
}

// Old function from the v1 planner - calculated ETAs using fixed speed assumptions
export function estimateETAMinutes(distanceKm: number, isUrban: boolean): number {
  const avgSpeedKmh = isUrban ? 25 : 60
  return Math.round((distanceKm / avgSpeedKmh) * 60)
}
