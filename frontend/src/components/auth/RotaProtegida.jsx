// Protege páginas que só podem ser vistas com sessão iniciada (ex.: perfil).
// Sem sessão, envia o utilizador para /login e guarda a página que queria abrir,
// para o Login o poder devolver lá depois de entrar (state.de).
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

function RotaProtegida() {
  const { autenticado } = useAuth()
  const localizacao = useLocation()

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ de: localizacao.pathname }} />
  }
  // Com sessão, mostra a página pedida
  return <Outlet />
}

export default RotaProtegida
