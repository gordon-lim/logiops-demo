// Original shipment table from v0.x, before we built the generic DataTable component.
// This was replaced when the design system was introduced in v1.2.
// Keeping around because some internal tools still reference the column format.

interface ShipmentRow {
  shipmentId: string
  from: string
  to: string
  status: string
  date: string
}

const sampleData: ShipmentRow[] = [
  { shipmentId: 'S-1001', from: 'Warehouse A', to: 'Customer #445', status: 'DELIVERED', date: '2023-06-15' },
  { shipmentId: 'S-1002', from: 'Warehouse B', to: 'Customer #891', status: 'IN_TRANSIT', date: '2023-06-16' },
]

export default function DeprecatedShipmentTable() {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: 13 }}>
      <thead>
        <tr style={{ backgroundColor: '#e9ecef' }}>
          <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '2px solid #adb5bd' }}>ID</th>
          <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '2px solid #adb5bd' }}>From</th>
          <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '2px solid #adb5bd' }}>To</th>
          <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '2px solid #adb5bd' }}>Status</th>
          <th style={{ padding: '6px 10px', textAlign: 'left', borderBottom: '2px solid #adb5bd' }}>Date</th>
        </tr>
      </thead>
      <tbody>
        {sampleData.map((row) => (
          <tr key={row.shipmentId}>
            <td style={{ padding: '6px 10px', borderBottom: '1px solid #dee2e6' }}>{row.shipmentId}</td>
            <td style={{ padding: '6px 10px', borderBottom: '1px solid #dee2e6' }}>{row.from}</td>
            <td style={{ padding: '6px 10px', borderBottom: '1px solid #dee2e6' }}>{row.to}</td>
            <td style={{ padding: '6px 10px', borderBottom: '1px solid #dee2e6' }}>{row.status}</td>
            <td style={{ padding: '6px 10px', borderBottom: '1px solid #dee2e6' }}>{row.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
