interface ShipmentTrackerProps {
  shipmentId: string
}

const trackingEvents = [
  { time: '2024-11-01 09:00', event: 'Order placed', location: 'New York, NY' },
  { time: '2024-11-01 14:30', event: 'Picked up by carrier', location: 'New York, NY' },
  { time: '2024-11-02 06:15', event: 'Arrived at sorting facility', location: 'Newark, NJ' },
  { time: '2024-11-02 18:00', event: 'Departed sorting facility', location: 'Newark, NJ' },
  { time: '2024-11-03 12:00', event: 'In transit', location: 'Indianapolis, IN' },
]

export default function ShipmentTracker({ shipmentId }: ShipmentTrackerProps) {
  return (
    <div className="card">
      <h3>Tracking History - {shipmentId}</h3>
      <div style={{ marginTop: '1rem' }}>
        {trackingEvents.map((event, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              gap: '1rem',
              padding: '0.75rem 0',
              borderLeft: '2px solid #e2e8f0',
              paddingLeft: '1rem',
              marginLeft: '0.5rem',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '-5px',
                top: '1rem',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: index === 0 ? '#1a73e8' : '#94a3b8',
              }}
            />
            <div>
              <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{event.time}</div>
              <div style={{ fontWeight: 500 }}>{event.event}</div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>{event.location}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
