import DataTable from '../../components/DataTable'
import StatusBadge from '../../components/StatusBadge'
import StatCard from '../../components/StatCard'
import { useDocumentTitle } from '../../lib/hooks'
import { featureFlags } from '../../config/flags'
import WarehouseV2Table from './WarehouseV2Table'

interface Warehouse {
  id: string
  name: string
  region: string
  capacity: number
  utilization: number
  status: string
  [key: string]: unknown
}

const warehouses: Warehouse[] = [
  { id: 'WH-0001', name: 'East Hub', region: 'us-east', capacity: 50000, utilization: 0.82, status: 'active' },
  { id: 'WH-0002', name: 'West Hub', region: 'us-west', capacity: 75000, utilization: 0.64, status: 'active' },
  { id: 'WH-0003', name: 'Central Distribution', region: 'us-east', capacity: 120000, utilization: 0.91, status: 'warning' },
  { id: 'WH-0004', name: 'South Facility', region: 'us-west', capacity: 30000, utilization: 0.45, status: 'active' },
  { id: 'WH-0005', name: 'EU Central', region: 'eu-central', capacity: 60000, utilization: 0.73, status: 'active' },
]

export default function WarehouseOverview() {
  useDocumentTitle('Warehouse')

  const totalCapacity = warehouses.reduce((sum, w) => sum + w.capacity, 0)
  const avgUtilization = warehouses.reduce((sum, w) => sum + w.utilization, 0) / warehouses.length

  if (featureFlags.useWarehouseV2Table) {
    return (
      <div>
        <div className="page-header">
          <h1>Warehouse Management</h1>
          <p>Monitor inventory and warehouse operations</p>
        </div>

        <div className="stats-grid">
          <StatCard label="Total Warehouses" value={warehouses.length} />
          <StatCard label="Total Capacity" value={totalCapacity.toLocaleString()} />
          <StatCard label="Avg Utilization" value={`${Math.round(avgUtilization * 100)}%`} />
          <StatCard label="Alerts" value="2" trend="down" />
        </div>

        <WarehouseV2Table warehouses={warehouses} />
      </div>
    )
  }

  // Legacy table rendering path
  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Name' },
    { key: 'region', header: 'Region' },
    {
      key: 'utilization',
      header: 'Utilization',
      render: (item: Warehouse) => `${Math.round(item.utilization * 100)}%`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: Warehouse) => <StatusBadge status={item.status} />,
    },
  ]

  return (
    <div>
      <div className="page-header">
        <h1>Warehouse Management</h1>
        <p>Monitor inventory and warehouse operations</p>
      </div>
      <DataTable columns={columns} data={warehouses} keyField="id" />
    </div>
  )
}
