import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import First from './First.jsx'
import Assignment from './Assignment.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Assignment></Assignment>
  </StrictMode>,
)
