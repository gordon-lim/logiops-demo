import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { useDocumentTitle } from '../../lib/hooks'
import { formatDate } from '../../lib/formatters'

interface Delivery {
  id: string
  shipmentId: string
  recipient: string
  address: string
  status: string
  scheduledDate: string
  driver: string
}

const deliveries: Delivery[] = [
  { id: 'DEL-001', shipmentId: 'SHP-001', recipient: 'Acme Corp', address: '123 Main St, Los Angeles, CA', status: 'in_transit', scheduledDate: '2024-11-05', driver: 'J. Martinez' },
  { id: 'DEL-002', shipmentId: 'SHP-002', recipient: 'TechStart Inc', address: '456 Oak Ave, Houston, TX', status: 'delivered', scheduledDate: '2024-11-01', driver: 'S. Chen' },
  { id: 'DEL-003', shipmentId: 'SHP-005', recipient: 'Global Imports', address: '789 Elm St, Philadelphia, PA', status: 'pending', scheduledDate: '2024-11-06', driver: 'R. Okafor' },
  { id: 'DEL-004', shipmentId: 'SHP-003', recipient: 'MountainView LLC', address: '321 Pine Rd, Denver, CO', status: 'pending', scheduledDate: '2024-11-08', driver: 'Unassigned' },
]

export default function DeliveryDashboard() {
  useDocumentTitle('Delivery')

  return (
    <div>
      <div className="page-header">
        <h1>Delivery Management</h1>
        <p>Track and manage last-mile deliveries</p>
      </div>

      <div className="stats-grid">
        <StatCard label="Today's Deliveries" value="47" />
        <StatCard label="Completed" value="31" trend="up" />
        <StatCard label="In Progress" value="12" />
        <StatCard label="Failed Attempts" value="4" trend="down" />
      </div>

      <div className="card">
        <h3>Upcoming Deliveries</h3>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Recipient</th>
              <th>Address</th>
              <th>Driver</th>
              <th>Scheduled</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((del) => (
              <tr key={del.id}>
                <td>{del.id}</td>
                <td>{del.recipient}</td>
                <td style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{del.address}</td>
                <td>{del.driver}</td>
                <td>{formatDate(del.scheduledDate)}</td>
                <td><StatusBadge status={del.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
