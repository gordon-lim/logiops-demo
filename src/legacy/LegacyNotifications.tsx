// Old notification center from before the toast system was introduced.
// This was used in the v0.x admin panel.
// No longer referenced anywhere in the active codebase.

import { useState } from 'react'

interface LegacyNotification {
  id: number
  message: string
  type: 'info' | 'warning' | 'error'
  read: boolean
  timestamp: string
}

const sampleNotifications: LegacyNotification[] = [
  { id: 1, message: 'Warehouse WH-0003 capacity at 90%', type: 'warning', read: false, timestamp: '2023-09-14 08:30' },
  { id: 2, message: 'Route RT-NYC-000142 completed', type: 'info', read: true, timestamp: '2023-09-14 07:45' },
  { id: 3, message: 'Failed delivery attempt for SHP-1089', type: 'error', read: false, timestamp: '2023-09-14 06:20' },
]

export default function LegacyNotifications() {
  const [notifications, setNotifications] = useState(sampleNotifications)

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const typeColors = {
    info: '#17a2b8',
    warning: '#ffc107',
    error: '#dc3545',
  }

  return (
    <div style={{ maxWidth: 400, border: '1px solid #ddd', borderRadius: 4 }}>
      <div style={{ backgroundColor: '#343a40', color: 'white', padding: '8px 12px', fontSize: 14 }}>
        Notifications ({notifications.filter(n => !n.read).length} unread)
      </div>
      {notifications.map(n => (
        <div
          key={n.id}
          onClick={() => markAsRead(n.id)}
          style={{
            padding: '8px 12px',
            borderBottom: '1px solid #eee',
            backgroundColor: n.read ? 'white' : '#f8f9fa',
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: typeColors[n.type] }} />
            <span>{n.message}</span>
          </div>
          <div style={{ color: '#999', fontSize: 11, marginTop: 2, paddingLeft: 14 }}>
            {n.timestamp}
          </div>
        </div>
      ))}
    </div>
  )
}
