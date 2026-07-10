import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Medications from './Medications'
import Pharmacies from './Pharmacies'
import Cart from './Cart'
import Checkout from './Checkout'
import Orders from './Orders'
import Subscriptions from './Subscriptions'
import DashboardPage from './DashboardPage'
import InventoryPage from './InventoryPage'
import { initialItems } from './data'

function App() {
  const [items, setItems] = useState(initialItems)

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/medications" element={<Medications />} />
      <Route path="/pharmacies" element={<Pharmacies />} />
      <Route
        path="/cart"
        element={<Cart items={items} setItems={setItems} />}
      />
      <Route path="/checkout" element={<Checkout items={items} />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/subscriptions" element={<Subscriptions />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
