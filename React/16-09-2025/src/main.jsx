import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import MyflipCart from './MyflipCart.jsx';
import "bootstrap/dist/css/bootstrap.min.css";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MyflipCart />
  </StrictMode>,
);
