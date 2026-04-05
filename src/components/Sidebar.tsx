import { NavLink } from 'react-router-dom'

const navItems = [
  { path: '/', label: 'Dashboard' },
  { path: '/shipments', label: 'Shipments' },
  { path: '/warehouse', label: 'Warehouse' },
  { path: '/routes', label: 'Route Planning' },
  { path: '/delivery', label: 'Delivery' },
  { path: '/admin', label: 'Admin' },
  { path: '/support', label: 'Support' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>LogiOps</h2>
      <nav>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
