import StatusBadge from '../../components/StatusBadge'

interface WarehouseRow {
  id: string
  name: string
  region: string
  capacity: number
  utilization: number
  status: string
}

interface WarehouseV2TableProps {
  warehouses: WarehouseRow[]
}

export default function WarehouseV2Table({ warehouses }: WarehouseV2TableProps) {
  return (
    <div className="card">
      <h3>Warehouses</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Region</th>
            <th>Capacity</th>
            <th>Utilization</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {warehouses.map((wh) => (
            <tr key={wh.id}>
              <td>{wh.id}</td>
              <td>{wh.name}</td>
              <td>{wh.region}</td>
              <td>{wh.capacity.toLocaleString()}</td>
              <td>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ background: '#e2e8f0', borderRadius: 4, height: 6, width: 80 }}>
                    <div
                      style={{
                        background: wh.utilization > 0.85 ? '#ef4444' : wh.utilization > 0.7 ? '#f59e0b' : '#22c55e',
                        borderRadius: 4,
                        height: '100%',
                        width: `${wh.utilization * 100}%`,
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '0.8rem' }}>{Math.round(wh.utilization * 100)}%</span>
                </div>
              </td>
              <td><StatusBadge status={wh.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
