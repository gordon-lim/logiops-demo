// Color utilities originally used for the charting module.
// Some of these are still referenced for status colors.

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const match = hex.match(/^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i)
  if (!match) return null
  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16),
  }
}

export function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')
}

export function lighten(hex: string, amount: number): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return hex
  return rgbToHex(
    Math.min(255, rgb.r + Math.round(amount * 255)),
    Math.min(255, rgb.g + Math.round(amount * 255)),
    Math.min(255, rgb.b + Math.round(amount * 255)),
  )
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: '#22c55e',
    delivered: '#22c55e',
    in_transit: '#3b82f6',
    pending: '#f59e0b',
    cancelled: '#ef4444',
    returned: '#6b7280',
    warning: '#f59e0b',
    critical: '#ef4444',
  }
  return colors[status] || '#6b7280'
}

// Chart color palette from the old analytics charts
export const CHART_COLORS = [
  '#4285F4', '#EA4335', '#FBBC05', '#34A853',
  '#FF6D01', '#46BDC6', '#7BAAF7', '#F07B72',
] as const

// Deprecated - was used for heatmap rendering in the old warehouse view
export function getHeatmapColor(value: number, min: number, max: number): string {
  const normalized = (value - min) / (max - min)
  const r = Math.round(255 * normalized)
  const g = Math.round(255 * (1 - normalized))
  return rgbToHex(r, g, 0)
}
