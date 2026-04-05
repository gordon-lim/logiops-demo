// Legacy route planner from before the Q1 2024 rewrite.
// The new RoutePlanner component replaced this with the optimized engine.
// This component used the old RT-XXX-NNNNNN route ID format.

import { useState } from 'react'

interface LegacyRoute {
  routeId: string
  description: string
  waypoints: string[]
  totalMiles: number
}

const legacyRoutes: LegacyRoute[] = [
  {
    routeId: 'RT-NYC-000142',
    description: 'Manhattan delivery circuit',
    waypoints: ['Depot A', 'W 34th St', 'E 42nd St', 'Union Sq', 'SoHo', 'Depot A'],
    totalMiles: 18.5,
  },
  {
    routeId: 'RT-CHI-000088',
    description: 'Chicago north side loop',
    waypoints: ['Depot C', 'Lincoln Park', 'Lakeview', 'Uptown', 'Depot C'],
    totalMiles: 22.1,
  },
]

export default function LegacyRoutePlanner() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div style={{ fontFamily: 'monospace', fontSize: 13 }}>
      <h3 style={{ marginBottom: 12 }}>Route Planner (v1)</h3>
      {legacyRoutes.map((route) => (
        <div
          key={route.routeId}
          style={{
            border: '1px solid #ddd',
            padding: 10,
            marginBottom: 8,
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(expanded === route.routeId ? null : route.routeId)}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>{route.routeId}</strong>
            <span>{route.totalMiles} mi</span>
          </div>
          <div style={{ color: '#666', marginTop: 4 }}>{route.description}</div>
          {expanded === route.routeId && (
            <div style={{ marginTop: 8, paddingLeft: 12 }}>
              {route.waypoints.map((wp, i) => (
                <div key={i} style={{ padding: '2px 0' }}>
                  {i + 1}. {wp}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
