export default function WarehouseCapacityWidget() {
  const warehouses = [
    { id: 'WH-0001', name: 'East Hub', capacity: 0.82 },
    { id: 'WH-0002', name: 'West Hub', capacity: 0.64 },
    { id: 'WH-0003', name: 'Central', capacity: 0.91 },
    { id: 'WH-0004', name: 'South', capacity: 0.45 },
  ]

  return (
    <div>
      <h3 style={{ marginBottom: '0.75rem' }}>Warehouse Capacity</h3>
      {warehouses.map((wh) => (
        <div key={wh.id} style={{ marginBottom: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <span>{wh.name}</span>
            <span>{Math.round(wh.capacity * 100)}%</span>
          </div>
          <div style={{ background: '#e2e8f0', borderRadius: 4, height: 8, marginTop: 4 }}>
            <div
              style={{
                background: wh.capacity > 0.85 ? '#ef4444' : wh.capacity > 0.7 ? '#f59e0b' : '#22c55e',
                borderRadius: 4,
                height: '100%',
                width: `${wh.capacity * 100}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
