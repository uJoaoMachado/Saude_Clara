// Ponto de entrada da aplicação React.
// - createRoot: liga o React ao <div id="root"> do index.html.
// - BrowserRouter: ativa a navegação entre páginas sem recarregar o site.
// - StrictMode: em desenvolvimento, avisa sobre más práticas no código.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
