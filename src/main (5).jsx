import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './Subscriptions.css'
import Subscriptions from './Subscriptions.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Subscriptions/>
  </StrictMode>,
)
