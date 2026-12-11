// Página mostrada quando o endereço não corresponde a nenhuma rota.
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="contentor" style={{ paddingTop: '4rem' }}>
      <h1>Página não encontrada</h1>
      <p>O endereço que procuras não existe ou foi alterado.</p>
      <Link to="/" className="botao botao--primario">Voltar ao início</Link>
    </section>
  )
}

export default NotFound
