/**
 * ReferralHub - Application Entry Point
 * @author Noel Regis
 * @email noelregis718@gmail.com
 * @github https://github.com/noelregis718
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
