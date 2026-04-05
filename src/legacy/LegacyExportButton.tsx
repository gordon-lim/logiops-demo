// CSV export button used in the old reporting module.
// The reporting module was migrated to the analytics service in Q3 2023.
// This component relied on LEGACY_EXPORT_ENDPOINT from constants.

import { LEGACY_EXPORT_ENDPOINT, LEGACY_EXPORT_FORMATS } from '../config/constants'

interface LegacyExportButtonProps {
  reportType: string
}

export default function LegacyExportButton({ reportType }: LegacyExportButtonProps) {
  const handleExport = (format: string) => {
    const url = `${LEGACY_EXPORT_ENDPOINT}?type=${reportType}&format=${format}`
    console.log('Exporting from:', url)
    window.open(url, '_blank')
  }

  return (
    <div style={{ display: 'inline-flex', gap: 4 }}>
      {LEGACY_EXPORT_FORMATS.map((format) => (
        <button
          key={format}
          onClick={() => handleExport(format)}
          style={{
            padding: '4px 10px',
            fontSize: 12,
            border: '1px solid #ccc',
            borderRadius: 3,
            backgroundColor: '#f8f9fa',
            cursor: 'pointer',
          }}
        >
          Export {format.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
