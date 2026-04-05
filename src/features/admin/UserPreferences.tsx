// User preferences panel - was planned for the admin settings page
// but the feature was deprioritized before launch.

import { useState } from 'react'

interface Preferences {
  theme: 'light' | 'dark'
  timezone: string
  notifications: boolean
  compactMode: boolean
}

const defaultPrefs: Preferences = {
  theme: 'light',
  timezone: 'America/New_York',
  notifications: true,
  compactMode: false,
}

export default function UserPreferences() {
  const [prefs, setPrefs] = useState<Preferences>(defaultPrefs)

  const updatePref = <K extends keyof Preferences>(key: K, value: Preferences[K]) => {
    setPrefs(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div style={{ maxWidth: 500 }}>
      <h3 style={{ marginBottom: '1rem' }}>User Preferences</h3>

      <div style={{ marginBottom: '0.75rem' }}>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: 4 }}>Theme</label>
        <select
          value={prefs.theme}
          onChange={(e) => updatePref('theme', e.target.value as 'light' | 'dark')}
          style={{ padding: '0.375rem 0.5rem' }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: 4 }}>Timezone</label>
        <select
          value={prefs.timezone}
          onChange={(e) => updatePref('timezone', e.target.value)}
          style={{ padding: '0.375rem 0.5rem' }}
        >
          <option value="America/New_York">Eastern</option>
          <option value="America/Chicago">Central</option>
          <option value="America/Denver">Mountain</option>
          <option value="America/Los_Angeles">Pacific</option>
          <option value="UTC">UTC</option>
        </select>
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <label style={{ fontSize: '0.875rem' }}>
          <input
            type="checkbox"
            checked={prefs.notifications}
            onChange={(e) => updatePref('notifications', e.target.checked)}
            style={{ marginRight: 6 }}
          />
          Enable notifications
        </label>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ fontSize: '0.875rem' }}>
          <input
            type="checkbox"
            checked={prefs.compactMode}
            onChange={(e) => updatePref('compactMode', e.target.checked)}
            style={{ marginRight: 6 }}
          />
          Compact mode
        </label>
      </div>

      <button className="btn btn-primary">Save Preferences</button>
    </div>
  )
}
