// Old ticket submission form from the original support module.
// Replaced by the new support widget (enableNewSupportWidget flag).
// The new widget handles submissions through the support API v2.

import { useState } from 'react'

export default function OldTicketForm() {
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Submitting ticket (legacy form):', { subject, description, priority })
    alert('Ticket submitted!')
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 500 }}>
      <h3 style={{ marginBottom: 12 }}>Submit Support Ticket</h3>

      <div style={{ marginBottom: 10 }}>
        <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Subject</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #ccc', borderRadius: 3 }}
          required
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ padding: '6px 8px', border: '1px solid #ccc', borderRadius: 3 }}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div style={{ marginBottom: 10 }}>
        <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ width: '100%', padding: '6px 8px', border: '1px solid #ccc', borderRadius: 3, minHeight: 100 }}
          required
        />
      </div>

      <button
        type="submit"
        style={{
          padding: '6px 16px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: 3,
          cursor: 'pointer',
        }}
      >
        Submit
      </button>
    </form>
  )
}
