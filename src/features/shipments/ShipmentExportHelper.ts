// Helper for exporting shipment data.
// Originally built for the CSV export feature, partially reused when
// the reporting service was introduced.

import { formatDate, formatCurrency } from '../../lib/formatters'

interface ShipmentExportRow {
  id: string
  trackingNumber: string
  origin: string
  destination: string
  status: string
  cost: number
  createdAt: string
}

export function formatShipmentForExport(shipment: ShipmentExportRow): string[] {
  return [
    shipment.id,
    shipment.trackingNumber,
    shipment.origin,
    shipment.destination,
    shipment.status,
    formatCurrency(shipment.cost),
    formatDate(shipment.createdAt),
  ]
}

export function generateCSVHeader(): string {
  return 'ID,Tracking Number,Origin,Destination,Status,Cost,Created At'
}

export function generateCSVContent(shipments: ShipmentExportRow[]): string {
  const header = generateCSVHeader()
  const rows = shipments.map(s => formatShipmentForExport(s).join(','))
  return [header, ...rows].join('\n')
}

// Used by the old batch import validation - no longer called
export function parseShipmentCSV(csv: string): ShipmentExportRow[] {
  const lines = csv.trim().split('\n').slice(1)
  return lines.map(line => {
    const [id, trackingNumber, origin, destination, status, , createdAt] = line.split(',')
    return { id, trackingNumber, origin, destination, status, cost: 0, createdAt }
  })
}
