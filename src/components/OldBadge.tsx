// Badge component from pre-design-system era
// Replaced by StatusBadge which follows the design tokens

interface OldBadgeProps {
  text: string
  color: 'success' | 'warning' | 'danger' | 'info'
}

const colorMap = {
  success: { bg: '#28a745', fg: '#fff' },
  warning: { bg: '#ffc107', fg: '#212529' },
  danger: { bg: '#dc3545', fg: '#fff' },
  info: { bg: '#17a2b8', fg: '#fff' },
}

export default function OldBadge({ text, color }: OldBadgeProps) {
  const colors = colorMap[color]
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 12,
        fontWeight: 600,
        backgroundColor: colors.bg,
        color: colors.fg,
      }}
    >
      {text}
    </span>
  )
}
