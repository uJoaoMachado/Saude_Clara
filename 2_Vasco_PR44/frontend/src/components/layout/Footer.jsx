// Rodapé do site: identificação do projeto e ligações úteis.
// O ano é calculado automaticamente para não ficar desatualizado.
import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  const anoAtual = new Date().getFullYear()

  return (
    <footer className="rodape">
      <div className="contentor rodape__interior">
        <div>
          <strong className="rodape__nome">Saúde-Clara</strong>
          <p>Literacia em saúde para jovens, em palavras simples.</p>
        </div>
        <ul className="rodape__ligacoes">
          <li><Link to="/areas-de-saude">Áreas de saúde</Link></li>
          <li><Link to="/noticias">Notícias</Link></li>
          <li><Link to="/privacidade">Política de privacidade</Link></li>
        </ul>
      </div>
      <p className="rodape__direitos">
        © {anoAtual} Projeto Saúde-Clara (consórcio ALFAS) · ISTEC Porto · Sistemas Multimédia I
      </p>
    </footer>
  )
}

export default Footer
