import StatCard from '../components/StatCard'
import DashboardWidgetRenderer from '../components/DashboardWidgetRenderer'
import { useDocumentTitle } from '../lib/hooks'
import { featureFlags } from '../config/flags'

export default function DashboardPage() {
  useDocumentTitle('Dashboard')

  return (
    <div>
      <div className="page-header">
        <h1>Operations Dashboard</h1>
        <p>Overview of logistics operations</p>
      </div>

      {featureFlags.enableDarkMode && (
        <div className="card" style={{ background: '#1e293b', color: '#e2e8f0', marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.875rem' }}>
            Dark mode preview is active. Some components may not render correctly.
          </p>
        </div>
      )}

      <div className="stats-grid">
        <StatCard label="Total Shipments" value="12,847" trend="up" />
        <StatCard label="Active Routes" value="34" />
        <StatCard label="Warehouses" value="5" />
        <StatCard label="On-Time Rate" value="96.2%" trend="up" />
      </div>

      <DashboardWidgetRenderer />
    </div>
  )
}
