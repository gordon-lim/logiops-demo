import { Routes, Route } from 'react-router-dom'
import DashboardPage from '../app/DashboardPage'
import ShipmentList from '../features/shipments/ShipmentList'
import ShipmentDetail from '../features/shipments/ShipmentDetail'
import WarehouseOverview from '../features/warehouse/WarehouseOverview'
import RoutePlanner from '../features/routing/RoutePlanner'
import DeliveryDashboard from '../features/delivery/DeliveryDashboard'
import AdminSettings from '../features/admin/AdminSettings'
import SupportPage from '../features/support/SupportPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/shipments" element={<ShipmentList />} />
      <Route path="/shipments/:id" element={<ShipmentDetail />} />
      <Route path="/warehouse" element={<WarehouseOverview />} />
      <Route path="/routes" element={<RoutePlanner />} />
      <Route path="/delivery" element={<DeliveryDashboard />} />
      <Route path="/admin" element={<AdminSettings />} />
      <Route path="/support" element={<SupportPage />} />
    </Routes>
  )
}
