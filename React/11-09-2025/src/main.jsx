import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// import Student from './Student.jsx'
// import App1, { Studentdetails,App} from './Student.jsx'
// import RadioButton from './RadioButton.jsx'
import Dropdown from './Dropdown.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Studentdetails/>
    <App/>
    <App1/> */}
    <Dropdown/>
  </StrictMode>,
)
