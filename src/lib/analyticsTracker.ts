// Analytics tracking utilities.
// The analytics service was migrated to a third-party provider in Q2 2024.
// These functions are no longer called but were never removed.

interface AnalyticsEvent {
  category: string
  action: string
  label?: string
  value?: number
}

export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window !== 'undefined' && 'analytics' in window) {
    console.log('[Analytics]', event)
  }
}

export function trackPageView(path: string): void {
  trackEvent({ category: 'navigation', action: 'pageview', label: path })
}

export function trackShipmentAction(action: string, shipmentId: string): void {
  trackEvent({ category: 'shipment', action, label: shipmentId })
}

export function trackWarehouseView(warehouseId: string): void {
  trackEvent({ category: 'warehouse', action: 'view', label: warehouseId })
}

export function initAnalytics(apiKey: string): void {
  console.log('[Analytics] Initialized with key:', apiKey.slice(0, 4) + '...')
}
