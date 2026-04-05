interface LoadingSpinnerProps {
  size?: number
  message?: string
}

export default function LoadingSpinner({ size = 32, message }: LoadingSpinnerProps) {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div
        style={{
          width: size,
          height: size,
          border: '3px solid #e2e8f0',
          borderTopColor: '#1a73e8',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
          margin: '0 auto',
        }}
      />
      {message && (
        <p style={{ marginTop: '0.75rem', color: '#64748b', fontSize: '0.875rem' }}>
          {message}
        </p>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )
}
