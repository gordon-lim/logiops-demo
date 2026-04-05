// Inventory table from the original warehouse module.
// This was replaced by the warehouse overview + detail views in Q2 2024.
// The data model here uses the old SKU format.

interface InventoryItem {
  sku: string
  name: string
  qty: number
  location: string
  lastUpdated: string
}

const inventory: InventoryItem[] = [
  { sku: 'SKU-A001', name: 'Packing Tape (Large)', qty: 2400, location: 'Aisle 3, Shelf B', lastUpdated: '2023-11-20' },
  { sku: 'SKU-A002', name: 'Bubble Wrap Roll', qty: 180, location: 'Aisle 1, Shelf A', lastUpdated: '2023-11-18' },
  { sku: 'SKU-B010', name: 'Corrugated Box 12x12', qty: 5600, location: 'Aisle 5, Shelf D', lastUpdated: '2023-11-22' },
  { sku: 'SKU-C003', name: 'Shipping Label Rolls', qty: 900, location: 'Aisle 2, Shelf C', lastUpdated: '2023-11-19' },
]

export default function OldInventoryTable() {
  return (
    <div>
      <h3 style={{ marginBottom: 12, fontFamily: 'monospace' }}>Inventory Report</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, fontFamily: 'monospace' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '6px 8px', textAlign: 'left', border: '1px solid #ccc' }}>SKU</th>
            <th style={{ padding: '6px 8px', textAlign: 'left', border: '1px solid #ccc' }}>Item</th>
            <th style={{ padding: '6px 8px', textAlign: 'right', border: '1px solid #ccc' }}>Qty</th>
            <th style={{ padding: '6px 8px', textAlign: 'left', border: '1px solid #ccc' }}>Location</th>
            <th style={{ padding: '6px 8px', textAlign: 'left', border: '1px solid #ccc' }}>Updated</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.sku}>
              <td style={{ padding: '6px 8px', border: '1px solid #ccc' }}>{item.sku}</td>
              <td style={{ padding: '6px 8px', border: '1px solid #ccc' }}>{item.name}</td>
              <td style={{ padding: '6px 8px', border: '1px solid #ccc', textAlign: 'right' }}>{item.qty}</td>
              <td style={{ padding: '6px 8px', border: '1px solid #ccc' }}>{item.location}</td>
              <td style={{ padding: '6px 8px', border: '1px solid #ccc' }}>{item.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
