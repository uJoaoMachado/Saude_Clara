// Página de login (US_B006): permite aos utilizadores registados entrar na plataforma.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  // dados: valores escritos pelo utilizador nos campos do formulário
  const [dados, setDados] = useState({ email: '', password: '' })

  /** Atualiza o campo alterado (usa o atributo name do input). */
  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setDados((anteriores) => ({ ...anteriores, [name]: value }))
  }

  return (
    <section className="login">
      <div className="login__cartao">
        {/* Painel de boas-vindas (lado esquerdo em ecrãs grandes) */}
        <aside className="login__painel" aria-hidden="true">
          <span className="login__simbolo">♥</span>
          <h2>Bem-vindo de volta!</h2>
          <p>Continua a aprender sobre saúde, ao teu ritmo.</p>
        </aside>

        <div className="login__formulario">
          <h1>Entrar</h1>
          <p className="login__subtitulo">Usa o email e a palavra-passe da tua conta.</p>

          <form noValidate>
            <div className="campo">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="nome@escola.pt"
                value={dados.email}
                onChange={atualizarCampo}
              />
            </div>

            <div className="campo">
              <label htmlFor="password">Palavra-passe</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={dados.password}
                onChange={atualizarCampo}
              />
            </div>

            <button type="submit" className="botao botao--primario login__entrar">
              Entrar
            </button>
          </form>

          <p className="login__registo">
            Ainda não tens conta? <Link to="/registo">Regista-te</Link>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Login
