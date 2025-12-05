import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'

import App from './App.jsx'
import NavBar from './NavBar.jsx'
import {Container,Row,Col} from 'react-bootstrap';
createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
      <NavBar />
      <App />

    </BrowserRouter>
  
)


