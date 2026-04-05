import { useParams } from 'react-router-dom'
import StatusBadge from '../../components/StatusBadge'
import { useDocumentTitle } from '../../lib/hooks'
import { formatDate, formatCurrency, formatWeight } from '../../lib/formatters'
import { featureFlags } from '../../config/flags'
import LegacyShipmentTimeline from '../../legacy/LegacyShipmentTimeline'
import ShipmentTracker from './ShipmentTracker'

export default function ShipmentDetail() {
  const { id } = useParams()
  useDocumentTitle(`Shipment ${id}`)

  const shipment = {
    id: id || 'SHP-001',
    trackingNumber: 'US123456789US',
    origin: 'New York, NY',
    destination: 'Los Angeles, CA',
    status: 'in_transit',
    weight: 12.5,
    cost: 45.99,
    createdAt: '2024-11-01',
    estimatedDelivery: '2024-11-05',
    carrier: 'FastFreight Inc.',
    notes: 'Handle with care - fragile electronics',
  }

  return (
    <div>
      <div className="page-header">
        <h1>Shipment {shipment.id}</h1>
        <p>Tracking: {shipment.trackingNumber}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Status</div>
          <div style={{ marginTop: '0.5rem' }}>
            <StatusBadge status={shipment.status} />
          </div>
        </div>
        <div className="stat-card">
          <div className="label">Weight</div>
          <div className="value">{formatWeight(shipment.weight)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Cost</div>
          <div className="value">{formatCurrency(shipment.cost)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Est. Delivery</div>
          <div className="value" style={{ fontSize: '1.1rem' }}>{formatDate(shipment.estimatedDelivery)}</div>
        </div>
      </div>

      <div className="card">
        <h3>Route Details</h3>
        <p style={{ marginTop: '0.5rem' }}>{shipment.origin} → {shipment.destination}</p>
        <p style={{ marginTop: '0.25rem', color: '#64748b', fontSize: '0.875rem' }}>
          Carrier: {shipment.carrier}
        </p>
      </div>

      {featureFlags.showLegacyShipmentTimeline ? (
        <LegacyShipmentTimeline shipmentId={shipment.id} />
      ) : (
        <ShipmentTracker shipmentId={shipment.id} />
      )}

      {shipment.notes && (
        <div className="card">
          <h3>Notes</h3>
          <p style={{ marginTop: '0.5rem', color: '#64748b' }}>{shipment.notes}</p>
        </div>
      )}
    </div>
  )
}
