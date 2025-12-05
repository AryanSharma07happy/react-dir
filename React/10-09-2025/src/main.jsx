import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import Interest from './Interest'
// import Checkbox from './Checkbox'
import Loop from './Loop'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Loop />
  </StrictMode>,
)
