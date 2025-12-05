import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ParentEmployee from './ParentEmployee.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ParentEmployee/>
  </StrictMode>,

)
