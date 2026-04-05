// Original dashboard page from v0.x before the widget-based system.
// Replaced by DashboardPage + DashboardWidgetRenderer.

import { useState, useEffect } from 'react'

interface DashboardMetric {
  label: string
  value: number
  change: number
}

export default function LegacyDashboard() {
  const [metrics, setMetrics] = useState<DashboardMetric[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulated API call
    setTimeout(() => {
      setMetrics([
        { label: 'Total Orders', value: 8421, change: 12 },
        { label: 'Pending', value: 342, change: -5 },
        { label: 'Delivered', value: 7891, change: 8 },
        { label: 'Returns', value: 188, change: 2 },
      ])
      setLoading(false)
    }, 500)
  }, [])

  if (loading) {
    return <div style={{ textAlign: 'center', padding: 40, color: '#999' }}>Loading dashboard...</div>
  }

  return (
    <div>
      <h2 style={{ fontFamily: 'monospace', marginBottom: 16 }}>LogiOps Dashboard v0.8</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {metrics.map((m) => (
          <div
            key={m.label}
            style={{
              border: '1px solid #ddd',
              padding: 12,
              borderRadius: 4,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase' }}>{m.label}</div>
            <div style={{ fontSize: 24, fontWeight: 'bold', margin: '4px 0' }}>{m.value.toLocaleString()}</div>
            <div style={{ fontSize: 12, color: m.change >= 0 ? 'green' : 'red' }}>
              {m.change >= 0 ? '+' : ''}{m.change}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
