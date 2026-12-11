// Menu de navegação principal.
// NavLink marca automaticamente a página atual com a classe "active".
import { NavLink } from 'react-router-dom'
import './NavBar.css'

// Lista de ligações públicas (páginas da US_B007). Fica num array para ser
// fácil acrescentar ou retirar páginas sem mexer no JSX.
const LIGACOES = [
  { para: '/', texto: 'Início' },
  { para: '/areas-de-saude', texto: 'Áreas de saúde' },
  { para: '/noticias', texto: 'Notícias' },
  { para: '/agenda', texto: 'Agenda' },
]

function NavBar() {
  return (
    <nav className="navbar" aria-label="Navegação principal">
      <ul className="navbar__lista">
        {LIGACOES.map((ligacao) => (
          <li key={ligacao.para}>
            <NavLink to={ligacao.para} end className="navbar__ligacao">
              {ligacao.texto}
            </NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/login" className="navbar__botao">Entrar</NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default NavBar
