// Menu de navegação principal.
// NavLink marca automaticamente a página atual com a classe "active".
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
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
  // menuAberto: estado que guarda se o menu está aberto em ecrãs pequenos.
  const [menuAberto, setMenuAberto] = useState(false)

  // Fecha o menu depois de escolher uma página (no telemóvel).
  const fecharMenu = () => setMenuAberto(false)

  // Sessão do utilizador: decide se mostra "Entrar" ou o nome + "Sair"
  const { autenticado, utilizador, sair } = useAuth()
  const navegar = useNavigate()

  /** Termina a sessão e volta à página inicial. */
  function terminarSessao() {
    sair()
    fecharMenu()
    navegar('/')
  }

  return (
    <nav className="navbar" aria-label="Navegação principal">
      {/* Botão "hambúrguer": só aparece em ecrãs pequenos (ver NavBar.css) */}
      <button
        type="button"
        className="navbar__alternar"
        aria-expanded={menuAberto}
        aria-controls="menu-principal"
        aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => setMenuAberto(!menuAberto)}
      >
        ☰
      </button>
      <ul id="menu-principal" className={`navbar__lista ${menuAberto ? 'navbar__lista--aberta' : ''}`}>
        {LIGACOES.map((ligacao) => (
          <li key={ligacao.para}>
            <NavLink to={ligacao.para} end className="navbar__ligacao" onClick={fecharMenu}>
              {ligacao.texto}
            </NavLink>
          </li>
        ))}
        {autenticado ? (
          <>
            <li>
              {/* O nome leva ao perfil do utilizador (US_B008) */}
              <NavLink to="/perfil" className="navbar__ligacao" onClick={fecharMenu}>
                Olá, {utilizador.nome.split(' ')[0]}
              </NavLink>
            </li>
            <li>
              <button type="button" className="navbar__botao navbar__botao--sair" onClick={terminarSessao}>
                Sair
              </button>
            </li>
          </>
        ) : (
          <>
            <li><NavLink to="/registo" className="navbar__ligacao" onClick={fecharMenu}>Criar conta</NavLink></li>
            <li><NavLink to="/login" className="navbar__botao" onClick={fecharMenu}>Entrar</NavLink></li>
          </>
        )}
      </ul>
    </nav>
  )
}

export default NavBar
