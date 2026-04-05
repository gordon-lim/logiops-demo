// Estimated delivery calculator.
// Was used on the shipment detail page before the backend started
// providing pre-calculated ETAs. The frontend calculation is no longer needed.

import { addBusinessDays } from '../../lib/dateUtils'
import { DELIVERY_PRIORITIES } from '../../config/constants'

type PriorityKey = keyof typeof DELIVERY_PRIORITIES

export function calculateEstimatedDelivery(
  shipDate: Date,
  priority: PriorityKey,
  distanceKm: number
): Date {
  const config = DELIVERY_PRIORITIES[priority]
  const baseDays = config.maxDays

  // Add extra days for long distances
  const extraDays = distanceKm > 2000 ? 2 : distanceKm > 1000 ? 1 : 0

  return addBusinessDays(shipDate, baseDays + extraDays)
}

export function isDeliveryLate(
  estimatedDate: Date,
  actualDate: Date | null
): boolean {
  if (!actualDate) {
    return estimatedDate < new Date()
  }
  return actualDate > estimatedDate
}

export function getDeliveryWindow(
  estimatedDate: Date
): { earliest: Date; latest: Date } {
  const earliest = new Date(estimatedDate)
  earliest.setHours(8, 0, 0, 0)
  const latest = new Date(estimatedDate)
  latest.setHours(18, 0, 0, 0)
  return { earliest, latest }
}
