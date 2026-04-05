import { useState } from 'react'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import { useDocumentTitle } from '../../lib/hooks'
import { featureFlags } from '../../config/flags'

interface Route {
  id: string
  name: string
  stops: number
  distance: number
  status: string
  driver: string
  estimatedTime: string
}

const routes: Route[] = [
  { id: 'route_abc12345', name: 'Metro East Loop', stops: 12, distance: 87.5, status: 'active', driver: 'J. Martinez', estimatedTime: '4h 20m' },
  { id: 'route_def67890', name: 'Downtown Express', stops: 8, distance: 32.1, status: 'active', driver: 'S. Chen', estimatedTime: '2h 15m' },
  { id: 'route_ghi11223', name: 'Suburban Circuit', stops: 18, distance: 142.3, status: 'pending', driver: 'R. Okafor', estimatedTime: '6h 30m' },
  { id: 'route_jkl44556', name: 'Industrial Zone', stops: 6, distance: 28.7, status: 'completed', driver: 'A. Petrov', estimatedTime: '1h 45m' },
]

export default function RoutePlanner() {
  useDocumentTitle('Route Planning')
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)

  return (
    <div>
      <div className="page-header">
        <h1>Route Planning</h1>
        <p>
          {featureFlags.enableNewRoutePlanner
            ? 'Optimized route planning with real-time adjustments'
            : 'Plan and manage delivery routes'}
        </p>
      </div>

      <div className="stats-grid">
        <StatCard label="Active Routes" value={routes.filter(r => r.status === 'active').length} />
        <StatCard label="Total Stops" value={routes.reduce((s, r) => s + r.stops, 0)} />
        <StatCard label="Total Distance" value={`${routes.reduce((s, r) => s + r.distance, 0).toFixed(0)} km`} />
        <StatCard label="Avg Efficiency" value="94%" trend="up" />
      </div>

      {featureFlags.enableExperimentalLoadBalancer && (
        <div className="card" style={{ background: '#fefce8', border: '1px solid #fde047' }}>
          <p style={{ fontSize: '0.875rem', color: '#854d0e' }}>
            Experimental load balancer is active. Routes are being auto-balanced across depots.
          </p>
        </div>
      )}

      <div className="card">
        <h3>Routes</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Driver</th>
              <th>Stops</th>
              <th>Distance</th>
              <th>Est. Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => (
              <tr
                key={route.id}
                onClick={() => setSelectedRoute(route.id)}
                style={{
                  cursor: 'pointer',
                  background: selectedRoute === route.id ? '#f0f9ff' : undefined,
                }}
              >
                <td>{route.name}</td>
                <td>{route.driver}</td>
                <td>{route.stops}</td>
                <td>{route.distance} km</td>
                <td>{route.estimatedTime}</td>
                <td><StatusBadge status={route.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
