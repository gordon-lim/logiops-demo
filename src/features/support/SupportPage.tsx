import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { useDocumentTitle } from '../../lib/hooks'
import { formatDateTime } from '../../lib/formatters'
import { featureFlags } from '../../config/flags'

interface Ticket {
  id: string
  subject: string
  customer: string
  status: string
  priority: string
  createdAt: string
}

const tickets: Ticket[] = [
  { id: 'TKT-001', subject: 'Missing package - order #4521', customer: 'john@acme.com', status: 'pending', priority: 'high', createdAt: '2024-11-03T14:30:00Z' },
  { id: 'TKT-002', subject: 'Damaged goods on delivery', customer: 'sarah@techstart.com', status: 'in_transit', priority: 'medium', createdAt: '2024-11-02T09:15:00Z' },
  { id: 'TKT-003', subject: 'Address change request', customer: 'mike@globalimports.com', status: 'delivered', priority: 'low', createdAt: '2024-11-01T16:45:00Z' },
  { id: 'TKT-004', subject: 'Bulk shipment inquiry', customer: 'ops@mountainview.com', status: 'pending', priority: 'medium', createdAt: '2024-11-04T08:00:00Z' },
]

export default function SupportPage() {
  useDocumentTitle('Support')
  const [filter, setFilter] = useState<string>('all')

  const filteredTickets = filter === 'all' ? tickets : tickets.filter(t => t.status === filter)

  return (
    <div>
      <div className="page-header">
        <h1>Customer Support</h1>
        <p>Manage support tickets and customer inquiries</p>
      </div>

      {featureFlags.enableNewSupportWidget && (
        <div className="card" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.875rem', color: '#166534' }}>
            New support widget is active. Customers can now submit tickets directly from the tracking page.
          </p>
        </div>
      )}

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        {['all', 'pending', 'in_transit', 'delivered'].map((status) => (
          <button
            key={status}
            className={`btn ${filter === status ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(status)}
          >
            {status === 'all' ? 'All' : status.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Customer</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.customer}</td>
                <td>
                  <StatusBadge
                    status={ticket.priority}
                    variant={ticket.priority === 'high' ? 'red' : ticket.priority === 'medium' ? 'yellow' : 'gray'}
                  />
                </td>
                <td><StatusBadge status={ticket.status} /></td>
                <td style={{ fontSize: '0.85rem' }}>{formatDateTime(ticket.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
