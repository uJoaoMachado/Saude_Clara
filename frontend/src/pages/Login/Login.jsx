// Página de login (US_B006): permite aos utilizadores registados entrar na plataforma.
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { validarEmail, validarPalavraPasse } from '../../utils/validacao.js'
import './Login.css'

function Login() {
  const { entrar } = useAuth()
  const navegar = useNavigate()
  const localizacao = useLocation()
  // Página para onde voltar depois do login (ex.: o perfil, se o utilizador
  // tentou abri-lo sem sessão). Por omissão, a página inicial.
  const destino = localizacao.state?.de || '/'

  // dados: valores escritos pelo utilizador nos campos do formulário
  const [dados, setDados] = useState({ email: '', password: '' })

  // erros: mensagem de erro de cada campo ('' = sem erro)
  const [erros, setErros] = useState({ email: '', password: '' })

  /** Atualiza o campo alterado (usa o atributo name do input). */
  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setDados((anteriores) => ({ ...anteriores, [name]: value }))
    // Ao corrigir um campo, o erro desse campo desaparece
    if (erros[name]) setErros((anteriores) => ({ ...anteriores, [name]: '' }))
  }

  // lembrar: se true, a sessão fica guardada mesmo depois de fechar o browser
  const [lembrar, setLembrar] = useState(false)

  // mostrarPalavraPasse: alterna o campo entre texto escondido e visível
  const [mostrarPalavraPasse, setMostrarPalavraPasse] = useState(false)

  // aCarregar: true enquanto se espera pela resposta da API (desativa o botão)
  const [aCarregar, setACarregar] = useState(false)
  // erroServidor: mensagem devolvida pela API (ex.: credenciais erradas)
  const [erroServidor, setErroServidor] = useState('')

  /** Valida todos os campos; devolve true se o formulário estiver correto. */
  function validar() {
    const novosErros = {
      email: validarEmail(dados.email),
      password: validarPalavraPasse(dados.password),
    }
    setErros(novosErros)
    return !novosErros.email && !novosErros.password
  }

  /** Envio do formulário: valida, chama a API e redireciona em caso de sucesso. */
  async function submeter(evento) {
    evento.preventDefault() // impede o browser de recarregar a página
    setErroServidor('')
    if (!validar()) return

    setACarregar(true)
    try {
      await entrar(dados.email, dados.password, lembrar)
      navegar(destino, { replace: true })
    } catch (erro) {
      setErroServidor(erro.message)
    } finally {
      setACarregar(false)
    }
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

          {/* Erro geral devolvido pela API; role="alert" faz o leitor de ecrã anunciá-lo */}
          {erroServidor && (
            <div className="login__alerta" role="alert">{erroServidor}</div>
          )}

          <form noValidate onSubmit={submeter}>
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
                aria-invalid={Boolean(erros.email)}
                aria-describedby={erros.email ? 'erro-email' : undefined}
              />
              {erros.email && <p id="erro-email" className="campo__erro">{erros.email}</p>}
            </div>

            <div className="campo">
              <label htmlFor="password">Palavra-passe</label>
              <div className="campo__com-botao">
                <input
                  id="password"
                  name="password"
                  type={mostrarPalavraPasse ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={dados.password}
                  onChange={atualizarCampo}
                  aria-invalid={Boolean(erros.password)}
                  aria-describedby={erros.password ? 'erro-password' : undefined}
                />
                <button
                  type="button"
                  className="campo__botao-ver"
                  onClick={() => setMostrarPalavraPasse(!mostrarPalavraPasse)}
                  aria-pressed={mostrarPalavraPasse}
                >
                  {mostrarPalavraPasse ? 'Esconder' : 'Mostrar'}
                </button>
              </div>
              {erros.password && <p id="erro-password" className="campo__erro">{erros.password}</p>}
            </div>

            <div className="login__opcoes">
              <label className="login__lembrar">
                <input
                  type="checkbox"
                  checked={lembrar}
                  onChange={(evento) => setLembrar(evento.target.checked)}
                />
                Lembrar-me
              </label>
              <Link to="/recuperar-palavra-passe">Esqueci-me da palavra-passe</Link>
            </div>

            <button type="submit" className="botao botao--primario login__entrar" disabled={aCarregar}>
              {aCarregar ? 'A entrar…' : 'Entrar'}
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
