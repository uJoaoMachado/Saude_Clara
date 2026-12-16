// Estrutura comum a todas as páginas: cabeçalho, conteúdo e rodapé.
// <Outlet /> é substituído pela página da rota atual (definida em App.jsx).
import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

function Layout() {
  return (
    <>
      {/* Ligação "saltar para o conteúdo": ajuda quem usa teclado ou leitor de ecrã */}
      <a href="#conteudo" className="saltar-conteudo">Saltar para o conteúdo</a>
      <Header />
      <main id="conteudo" className="conteudo-principal">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
