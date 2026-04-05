import { Suspense } from 'react'
import { getWidget } from '../lib/widgetRegistry'
import { defaultDashboardWidgets } from '../config/widgetConfig'
import LoadingSpinner from './LoadingSpinner'

export default function DashboardWidgetRenderer() {
  const visibleWidgets = defaultDashboardWidgets
    .filter((w) => w.visible)
    .sort((a, b) => a.position - b.position)

  return (
    <div>
      {visibleWidgets.map((config) => {
        const widget = getWidget(config.id)
        if (!widget) return null

        const WidgetComponent = widget.component

        return (
          <div key={config.id} className="card">
            <Suspense fallback={<LoadingSpinner message={`Loading ${widget.label}...`} />}>
              <WidgetComponent />
            </Suspense>
          </div>
        )
      })}
    </div>
  )
}
