import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


//arhivo main 
createRoot(document.getElementById('root')).render(
  <StrictMode>
     {/* Aquí llamamos a App que es donde tenemos todo el código */}
    <App />
  </StrictMode>,
)
