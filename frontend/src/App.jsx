// Definição das rotas (páginas) da aplicação.
// Todas as páginas ficam dentro do Layout, que mostra o cabeçalho e o rodapé.
import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login/Login.jsx'
import Registo from './pages/Registo/Registo.jsx'
import Perfil from './pages/Perfil/Perfil.jsx'
import RotaProtegida from './components/auth/RotaProtegida.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registo" element={<Registo />} />
        {/* Páginas só para quem tem sessão iniciada */}
        <Route element={<RotaProtegida />}>
          <Route path="/perfil" element={<Perfil />} />
        </Route>
        {/* "*" apanha qualquer endereço que não exista */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
