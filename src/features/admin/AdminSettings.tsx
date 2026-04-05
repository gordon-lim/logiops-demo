import { useState } from 'react'
import { useDocumentTitle } from '../../lib/hooks'
import { featureFlags } from '../../config/flags'
import { WAREHOUSE_REGIONS, DELIVERY_PRIORITIES, PAGINATION_DEFAULT } from '../../config/constants'

export default function AdminSettings() {
  useDocumentTitle('Admin Settings')
  const [defaultPageSize, setDefaultPageSize] = useState(PAGINATION_DEFAULT)

  return (
    <div>
      <div className="page-header">
        <h1>Admin Settings</h1>
        <p>System configuration and preferences</p>
      </div>

      <div className="card">
        <h3>Feature Flags</h3>
        <table>
          <thead>
            <tr>
              <th>Flag</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(featureFlags).map(([key, value]) => (
              <tr key={key}>
                <td style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>{key}</td>
                <td>
                  <span className={`badge ${value ? 'badge-green' : 'badge-gray'}`}>
                    {value ? 'enabled' : 'disabled'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Warehouse Regions</h3>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
          {WAREHOUSE_REGIONS.map((region) => (
            <span key={region} className="badge badge-blue">{region}</span>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Delivery Priorities</h3>
        <table>
          <thead>
            <tr>
              <th>Priority</th>
              <th>Label</th>
              <th>Max Days</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(DELIVERY_PRIORITIES).map(([key, val]) => (
              <tr key={key}>
                <td style={{ fontFamily: 'monospace' }}>{key}</td>
                <td>{val.label}</td>
                <td>{val.maxDays}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Display Settings</h3>
        <div style={{ marginTop: '0.5rem' }}>
          <label style={{ fontSize: '0.875rem', color: '#64748b' }}>
            Default page size:
            <select
              value={defaultPageSize}
              onChange={(e) => setDefaultPageSize(Number(e.target.value))}
              style={{ marginLeft: '0.5rem', padding: '0.25rem 0.5rem' }}
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </label>
        </div>
      </div>
    </div>
  )
}
