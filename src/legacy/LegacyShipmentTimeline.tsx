// Legacy shipment timeline component
// Replaced by ShipmentTracker in v1.3 - kept behind showLegacyShipmentTimeline flag

interface LegacyShipmentTimelineProps {
  shipmentId: string
}

const timelineData = [
  { date: '2024-11-01', label: 'Created', detail: 'Shipment order created' },
  { date: '2024-11-01', label: 'Processing', detail: 'At origin facility' },
  { date: '2024-11-02', label: 'Shipped', detail: 'Left origin facility' },
  { date: '2024-11-03', label: 'In Transit', detail: 'En route to destination' },
]

export default function LegacyShipmentTimeline({ shipmentId }: LegacyShipmentTimelineProps) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 16, marginBottom: 16 }}>
      <h4 style={{ fontFamily: 'monospace', marginBottom: 12 }}>
        Timeline: {shipmentId}
      </h4>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <tbody>
          {timelineData.map((entry, idx) => (
            <tr key={idx}>
              <td style={{ padding: '4px 8px', color: '#666', width: 100 }}>{entry.date}</td>
              <td style={{ padding: '4px 8px', fontWeight: 'bold' }}>{entry.label}</td>
              <td style={{ padding: '4px 8px', color: '#888' }}>{entry.detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
