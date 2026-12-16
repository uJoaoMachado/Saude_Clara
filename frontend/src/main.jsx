// Ponto de entrada da aplicação React.
// - createRoot: liga o React ao <div id="root"> do index.html.
// - BrowserRouter: ativa a navegação entre páginas sem recarregar o site.
// - AuthProvider: disponibiliza a sessão do utilizador a toda a aplicação.
// - StrictMode: em desenvolvimento, avisa sobre más práticas no código.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
// Os estilos globais são importados antes da App para que os estilos de cada
// componente (importados depois) possam sobrepor-se às regras gerais.
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './styles/global.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
