// Utility for shipment status transitions and display logic.

import { ShipmentStatus } from '../../config/constants'

export function getNextStatus(current: ShipmentStatus): ShipmentStatus | null {
  const transitions: Record<ShipmentStatus, ShipmentStatus | null> = {
    pending: 'in_transit',
    in_transit: 'delivered',
    delivered: null,
    cancelled: null,
    returned: null,
  }
  return transitions[current]
}

export function canCancel(status: ShipmentStatus): boolean {
  return status === 'pending' || status === 'in_transit'
}

export function getStatusDescription(status: ShipmentStatus): string {
  const descriptions: Record<ShipmentStatus, string> = {
    pending: 'Shipment is being prepared for dispatch',
    in_transit: 'Shipment is on its way to the destination',
    delivered: 'Shipment has been delivered successfully',
    cancelled: 'Shipment has been cancelled',
    returned: 'Shipment has been returned to sender',
  }
  return descriptions[status]
}

// Old priority calculation from before the priority field was added to shipments
export function calculatePriorityScore(weight: number, distance: number, daysUntilDeadline: number): number {
  const weightFactor = weight > 50 ? 3 : weight > 20 ? 2 : 1
  const distanceFactor = distance > 1000 ? 2 : 1
  const urgencyFactor = daysUntilDeadline <= 1 ? 5 : daysUntilDeadline <= 3 ? 3 : 1
  return weightFactor * distanceFactor * urgencyFactor
}
