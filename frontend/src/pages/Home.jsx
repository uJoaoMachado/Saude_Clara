// Página inicial (provisória). O conteúdo final depende das US_B001 e US_B007.
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <section className="inicio contentor">
      <h1>Saúde explicada em palavras simples</h1>
      <p>
        Webinars, workshops e materiais para perceberes melhor a tua saúde.
        Responde aos questionários, ganha badges e obtém certificados.
      </p>
      <div className="inicio__acoes">
        <Link to="/registo" className="botao botao--primario">Criar conta</Link>
        <Link to="/areas-de-saude" className="botao botao--secundario">Explorar conteúdos</Link>
      </div>
    </section>
  )
}

export default Home
