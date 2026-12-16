// Cabeçalho do site: logótipo (ligação para a página inicial) e menu de navegação.
// Aparece em todas as páginas porque é usado pelo componente Layout.
import { Link } from 'react-router-dom'
import NavBar from './NavBar.jsx'
import './Header.css'

function Header() {
  return (
    <header className="cabecalho">
      <div className="contentor cabecalho__interior">
        {/* Logótipo: símbolo + nome da plataforma */}
        <Link to="/" className="cabecalho__logo" aria-label="Saúde-Clara, página inicial">
          <span className="cabecalho__simbolo" aria-hidden="true">♥</span>
          Saúde-Clara
        </Link>
        <NavBar />
      </div>
    </header>
  )
}

export default Header
