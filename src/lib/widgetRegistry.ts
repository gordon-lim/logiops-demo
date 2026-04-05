import { ComponentType, lazy } from 'react'

interface WidgetDefinition {
  component: ComponentType
  label: string
  category: string
}

const registry: Record<string, WidgetDefinition> = {}

export function registerWidget(id: string, definition: WidgetDefinition) {
  registry[id] = definition
}

export function getWidget(id: string): WidgetDefinition | undefined {
  return registry[id]
}

export function getAllWidgets(): Record<string, WidgetDefinition> {
  return { ...registry }
}

// Register built-in widgets
registerWidget('shipment-summary', {
  component: lazy(() => import('../components/ShipmentSummaryWidget')),
  label: 'Shipment Summary',
  category: 'shipments',
})

registerWidget('warehouse-capacity', {
  component: lazy(() => import('../components/WarehouseCapacityWidget')),
  label: 'Warehouse Capacity',
  category: 'warehouse',
})
