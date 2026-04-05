import { useState } from 'react'
import DataTable from '../../components/DataTable'
import StatusBadge from '../../components/StatusBadge'
import SearchInput from '../../components/SearchInput'
import { useDocumentTitle } from '../../lib/hooks'
import { formatDate, formatCurrency } from '../../lib/formatters'
import { featureFlags } from '../../config/flags'

interface Shipment {
  id: string
  trackingNumber: string
  origin: string
  destination: string
  status: string
  weight: number
  cost: number
  createdAt: string
  estimatedDelivery: string
  [key: string]: unknown
}

const mockShipments: Shipment[] = [
  { id: 'SHP-001', trackingNumber: 'US123456789US', origin: 'New York, NY', destination: 'Los Angeles, CA', status: 'in_transit', weight: 12.5, cost: 45.99, createdAt: '2024-11-01', estimatedDelivery: '2024-11-05' },
  { id: 'SHP-002', trackingNumber: 'US987654321US', origin: 'Chicago, IL', destination: 'Houston, TX', status: 'delivered', weight: 5.2, cost: 22.50, createdAt: '2024-10-28', estimatedDelivery: '2024-11-01' },
  { id: 'SHP-003', trackingNumber: 'US456789123US', origin: 'Seattle, WA', destination: 'Denver, CO', status: 'pending', weight: 30.0, cost: 89.00, createdAt: '2024-11-02', estimatedDelivery: '2024-11-08' },
  { id: 'SHP-004', trackingNumber: 'US321654987US', origin: 'Miami, FL', destination: 'Atlanta, GA', status: 'cancelled', weight: 8.1, cost: 35.00, createdAt: '2024-10-25', estimatedDelivery: '2024-10-30' },
  { id: 'SHP-005', trackingNumber: 'US654321789US', origin: 'Boston, MA', destination: 'Philadelphia, PA', status: 'in_transit', weight: 15.7, cost: 52.00, createdAt: '2024-11-03', estimatedDelivery: '2024-11-06' },
  { id: 'SHP-006', trackingNumber: 'US789123456US', origin: 'Phoenix, AZ', destination: 'Portland, OR', status: 'delivered', weight: 22.3, cost: 67.50, createdAt: '2024-10-20', estimatedDelivery: '2024-10-25' },
]

export default function ShipmentList() {
  useDocumentTitle('Shipments')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredShipments = mockShipments.filter((s) =>
    searchQuery === '' ||
    s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.destination.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'trackingNumber', header: 'Tracking #' },
    { key: 'origin', header: 'Origin' },
    { key: 'destination', header: 'Destination' },
    {
      key: 'status',
      header: 'Status',
      render: (item: Shipment) => <StatusBadge status={item.status} />,
    },
    {
      key: 'cost',
      header: 'Cost',
      render: (item: Shipment) => formatCurrency(item.cost),
    },
    {
      key: 'createdAt',
      header: 'Created',
      render: (item: Shipment) => formatDate(item.createdAt),
    },
  ]

  return (
    <div>
      <div className="page-header">
        <h1>Shipments</h1>
        <p>Manage and track all shipments</p>
      </div>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <SearchInput
          placeholder="Search by tracking # or destination..."
          onSearch={setSearchQuery}
        />
        <button className="btn btn-primary">+ New Shipment</button>
      </div>

      {featureFlags.enableRealtimeTracking && (
        <div className="card" style={{ marginBottom: '1rem', background: '#f0f9ff', border: '1px solid #bae6fd' }}>
          <p style={{ fontSize: '0.875rem', color: '#0369a1' }}>
            Real-time tracking is active. Shipment positions update every 30 seconds.
          </p>
        </div>
      )}

      <DataTable columns={columns} data={filteredShipments} keyField="id" />
    </div>
  )
}
