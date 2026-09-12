import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import { useAuth } from '../context/AuthContext'

// Pages
import Home from '../pages/Home'
import Print from '../pages/Print'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Success from '../pages/Success'
import Orders from '../pages/Orders'
import Handouts from '../pages/Handouts'
import Login from '../pages/admin/Login'
import PaymentCallback from '../pages/PaymentCallback'

// Admin Pages
import AdminDashboard from '../pages/admin/Dashboard'
import AdminOrders from '../pages/admin/Orders'
import AdminPricing from '../pages/admin/Pricing'
import AdminHandouts from '../pages/admin/Handouts'

// Protected Route Component
function ProtectedRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth()
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }
  
  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/admin-login" replace />
  }
  
  return children
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes with Layout */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/print" element={<Print />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/payment/callback" element={<PaymentCallback />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/handouts" element={<Handouts />} />
      </Route>
      
      {/* Admin Login */}
      <Route path="/admin-login" element={<Login />} />
      
      {/* Protected Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/orders" element={
        <ProtectedRoute>
          <AdminOrders />
        </ProtectedRoute>
      } />
      <Route path="/admin/pricing" element={
        <ProtectedRoute>
          <AdminPricing />
        </ProtectedRoute>
      } />
      <Route path="/admin/handouts" element={
        <ProtectedRoute>
          <AdminHandouts />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default AppRoutes
