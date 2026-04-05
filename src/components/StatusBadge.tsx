type BadgeVariant = 'green' | 'yellow' | 'red' | 'blue' | 'gray'

interface StatusBadgeProps {
  status: string
  variant?: BadgeVariant
}

const statusVariantMap: Record<string, BadgeVariant> = {
  delivered: 'green',
  in_transit: 'blue',
  pending: 'yellow',
  cancelled: 'red',
  returned: 'gray',
  active: 'green',
  inactive: 'gray',
  warning: 'yellow',
  critical: 'red',
}

export default function StatusBadge({ status, variant }: StatusBadgeProps) {
  const resolvedVariant = variant || statusVariantMap[status] || 'gray'

  return (
    <span className={`badge badge-${resolvedVariant}`}>
      {status.replace(/_/g, ' ')}
    </span>
  )
}
