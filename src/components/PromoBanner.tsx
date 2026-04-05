interface PromoBannerProps {
  title: string
  description: string
  ctaText?: string
  onDismiss?: () => void
}

export default function PromoBanner({ title, description, ctaText, onDismiss }: PromoBannerProps) {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: 8,
        padding: '1.25rem',
        marginBottom: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{title}</h3>
        <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{description}</p>
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {ctaText && (
          <button
            className="btn"
            style={{ background: 'white', color: '#667eea' }}
          >
            {ctaText}
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontSize: '1.25rem' }}
          >
            x
          </button>
        )}
      </div>
    </div>
  )
}
