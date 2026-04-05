import { ReactNode } from 'react'

interface DashboardWidgetOldProps {
  title: string
  children: ReactNode
  collapsible?: boolean
}

// Original dashboard widget container from v0.x
// Replaced by the card-based layout in v1.2
export default function DashboardWidgetOld({ title, children, collapsible }: DashboardWidgetOldProps) {
  return (
    <div
      style={{
        border: '1px solid #dee2e6',
        borderRadius: 4,
        marginBottom: 16,
      }}
    >
      <div
        style={{
          backgroundColor: '#f8f9fa',
          padding: '8px 12px',
          borderBottom: '1px solid #dee2e6',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <strong style={{ fontSize: 14 }}>{title}</strong>
        {collapsible && (
          <button style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
            [-]
          </button>
        )}
      </div>
      <div style={{ padding: 12 }}>{children}</div>
    </div>
  )
}
