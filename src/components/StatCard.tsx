interface StatCardProps {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'flat'
}

export default function StatCard({ label, value, trend }: StatCardProps) {
  const trendIcon = trend === 'up' ? '+' : trend === 'down' ? '-' : ''

  return (
    <div className="stat-card">
      <div className="label">{label}</div>
      <div className="value">
        {trendIcon && <span style={{ fontSize: '0.8em', marginRight: 4 }}>{trendIcon}</span>}
        {value}
      </div>
    </div>
  )
}
