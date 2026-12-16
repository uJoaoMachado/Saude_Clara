import { Link } from 'react-router-dom'
import { areas, noticias, agenda } from './conteudos.js'
import './Publicas.css'

function PaginaPublica({ titulo, descricao, itens, exemplo = false }) {
  return <section className="contentor publicas"><h1>{titulo}</h1><p>{descricao}</p>
    {exemplo && <p className="publicas__nota">Conteúdos demonstrativos da Sprint B.</p>}
    <div className="publicas__grelha">{itens.map(item => <article className="publicas__cartao" key={item.id}>
      {item.detalhe && <p className="publicas__nota">{item.detalhe}</p>}<h2>{item.titulo}</h2><p>{item.texto}</p>
    </article>)}</div><p><Link to="/">Voltar ao início</Link></p></section>
}
export function AreasSaude() { return <PaginaPublica titulo="Áreas de saúde" descricao="Explora temas de saúde e bem-estar em palavras simples." itens={areas} /> }
export function Noticias() { return <PaginaPublica titulo="Notícias" descricao="Novidades sobre a plataforma e literacia em saúde." itens={noticias} exemplo /> }
export function Agenda() { return <PaginaPublica titulo="Agenda de atividades" descricao="Conhece os workshops e webinars previstos para a demonstração." itens={agenda} exemplo /> }
