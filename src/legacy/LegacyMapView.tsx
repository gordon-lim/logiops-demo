// Old map view placeholder used before the mapping library integration.
// Replaced by the route visualization in RoutePlanner.

import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from '../config/constants'

interface LegacyMapViewProps {
  markers?: Array<{ lat: number; lng: number; label: string }>
}

export default function LegacyMapView({ markers = [] }: LegacyMapViewProps) {
  return (
    <div
      style={{
        width: '100%',
        height: 300,
        backgroundColor: '#e8f4f8',
        border: '2px dashed #91d5ff',
        borderRadius: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#666',
        fontSize: 13,
      }}
    >
      <div style={{ marginBottom: 8, fontSize: 24 }}>🗺️</div>
      <div>Map Placeholder</div>
      <div style={{ fontSize: 11, color: '#999', marginTop: 4 }}>
        Center: {DEFAULT_MAP_CENTER.lat}, {DEFAULT_MAP_CENTER.lng} | Zoom: {DEFAULT_MAP_ZOOM}
      </div>
      {markers.length > 0 && (
        <div style={{ marginTop: 8, fontSize: 11 }}>
          {markers.length} marker(s)
        </div>
      )}
    </div>
  )
}
