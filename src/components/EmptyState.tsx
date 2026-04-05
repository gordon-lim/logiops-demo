interface EmptyStateProps {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
}

export default function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
      <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📦</div>
      <h3 style={{ fontSize: '1.1rem', color: '#334155', marginBottom: '0.5rem' }}>{title}</h3>
      {description && <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>{description}</p>}
      {actionLabel && onAction && (
        <button className="btn btn-primary" onClick={onAction}>{actionLabel}</button>
      )}
    </div>
  )
}
