import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import InteractiveCard from './components/InteractiveCard.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <InteractiveCard />
        <App/>
  </StrictMode>,
)
