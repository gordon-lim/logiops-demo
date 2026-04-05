// Dashboard widget configuration.
// Widgets are rendered by the DashboardPage using the widget registry.
// The 'id' field maps to registered widget components.

export interface WidgetConfig {
  id: string
  position: number
  size: 'small' | 'medium' | 'large'
  visible: boolean
}

export const defaultDashboardWidgets: WidgetConfig[] = [
  { id: 'shipment-summary', position: 1, size: 'large', visible: true },
  { id: 'warehouse-capacity', position: 2, size: 'medium', visible: true },
  { id: 'route-efficiency', position: 3, size: 'medium', visible: false },
  { id: 'delivery-heatmap', position: 4, size: 'large', visible: false },
]
