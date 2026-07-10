import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './Home'
import Cart from './Cart'
import Checkout from './Checkout'
import Orders from './Orders'
import Subscriptions from './Subscriptions'
import DashboardPage from './DashboardPage'
import InventoryPage from './InventoryPage'
import { initialItems } from './data'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [lang, setLang] = useState('en')
  const [items, setItems] = useState(initialItems)

  const shared = { darkMode, setDarkMode, lang, setLang }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/cart"
        element={<Cart {...shared} items={items} setItems={setItems} />}
      />
      <Route path="/checkout" element={<Checkout {...shared} items={items} />} />
      <Route path="/orders" element={<Orders />} />
      <Route path="/subscriptions" element={<Subscriptions />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/inventory" element={<InventoryPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
