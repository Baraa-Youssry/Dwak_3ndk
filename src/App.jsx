import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Cart from './Cart'
import Checkout from './Checkout'
import { initialItems } from './data'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [lang, setLang] = useState('en')
  const [items, setItems] = useState(initialItems)

  const shared = { darkMode, setDarkMode, lang, setLang }

  return (
    <Routes>
      <Route
        path="/"
        element={<Cart {...shared} items={items} setItems={setItems} />}
      />
      <Route
        path="/checkout"
        element={<Checkout {...shared} items={items} />}
      />
    </Routes>
  )
}

export default App
