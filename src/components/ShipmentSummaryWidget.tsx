import StatCard from './StatCard'

export default function ShipmentSummaryWidget() {
  return (
    <div>
      <h3 style={{ marginBottom: '0.75rem' }}>Shipment Overview</h3>
      <div className="stats-grid">
        <StatCard label="Total Shipments" value="12,847" trend="up" />
        <StatCard label="In Transit" value="3,291" />
        <StatCard label="Delivered Today" value="847" trend="up" />
        <StatCard label="Exceptions" value="23" trend="down" />
      </div>
    </div>
  )
}
