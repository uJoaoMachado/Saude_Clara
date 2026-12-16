// Página de perfil (US_B008): o utilizador vê e atualiza os seus dados pessoais.
import { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext.jsx'
import { obterPerfil, atualizarPerfil } from '../../services/perfilService.js'
import { validarNome, validarEmail, validarDataNascimento } from '../../utils/validacao.js'
import { GENEROS, ANOS_ESCOLARIDADE, textoDaOpcao } from '../../constants/opcoes.js'
import './Perfil.css'

/** Iniciais do nome para o avatar (ex.: "Ana Silva" -> "AS"). */
function obterIniciais(nome) {
  const partes = nome.trim().split(/\s+/)
  return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase()
}

/** Idade em anos completos a partir da data de nascimento (AAAA-MM-DD). */
function calcularIdade(dataNascimento) {
  const nascimento = new Date(dataNascimento)
  const hoje = new Date()
  let idade = hoje.getFullYear() - nascimento.getFullYear()
  const aindaNaoFezAnos =
    hoje.getMonth() < nascimento.getMonth() ||
    (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate())
  if (aindaNaoFezAnos) idade -= 1
  return idade
}

/** Data no formato português (14/03/2010). */
function formatarData(data) {
  return data ? new Date(data).toLocaleDateString('pt-PT') : '—'
}

function Perfil() {
  const { utilizador, token, atualizarUtilizador } = useAuth()

  // perfil: dados vindos da API; aCarregar e erroCarregar: estado do pedido
  const [perfil, setPerfil] = useState(null)
  const [aCarregar, setACarregar] = useState(true)
  const [erroCarregar, setErroCarregar] = useState('')

  // aEditar: alterna entre ver os dados e o formulário de edição
  const [aEditar, setAEditar] = useState(false)
  // formulario: cópia dos dados que o utilizador está a alterar
  const [formulario, setFormulario] = useState(null)

  // aGuardar: true enquanto a API grava; mensagem: resultado da gravação
  const [aGuardar, setAGuardar] = useState(false)
  const [mensagem, setMensagem] = useState({ tipo: '', texto: '' })

  // erros: mensagem de erro de cada campo do formulário
  const [erros, setErros] = useState({})

  /** Abre o formulário com os valores atuais do perfil. */
  function iniciarEdicao() {
    setFormulario({ ...perfil })
    setErros({})
    setAEditar(true)
  }

  /** Valida os campos obrigatórios; devolve true se estiver tudo certo. */
  function validar() {
    const novosErros = {
      nome: validarNome(formulario.nome),
      email: validarEmail(formulario.email),
      dataNascimento: validarDataNascimento(formulario.dataNascimento),
    }
    setErros(novosErros)
    return Object.values(novosErros).every((mensagem) => !mensagem)
  }

  /** Grava as alterações na API e volta ao modo de visualização. */
  async function guardar(evento) {
    evento.preventDefault()
    setMensagem({ tipo: '', texto: '' })
    if (!validar()) return

    setAGuardar(true)
    try {
      // Os <select> devolvem texto ("10"); a API espera números (ou null se vazio)
      const dados = {
        ...formulario,
        generoId: formulario.generoId ? Number(formulario.generoId) : null,
        anoEscolaridadeId: formulario.anoEscolaridadeId ? Number(formulario.anoEscolaridadeId) : null,
      }
      const atualizado = await atualizarPerfil(token, utilizador.id, dados)
      setPerfil(atualizado)
      // Atualiza também a sessão, para o cabeçalho mostrar o novo nome
      atualizarUtilizador({ nome: atualizado.nome, email: atualizado.email })
      setAEditar(false)
      setMensagem({ tipo: 'sucesso', texto: 'Os teus dados foram atualizados.' })
    } catch (erro) {
      setMensagem({ tipo: 'erro', texto: erro.message })
    } finally {
      setAGuardar(false)
    }
  }

  /** Fecha o formulário sem gravar (as alterações são descartadas). */
  function cancelarEdicao() {
    setFormulario(null)
    setAEditar(false)
  }

  /** Atualiza o campo alterado no formulário (usa o atributo name). */
  function atualizarCampo(evento) {
    const { name, value } = evento.target
    setFormulario((anterior) => ({ ...anterior, [name]: value }))
    if (erros[name]) setErros((anteriores) => ({ ...anteriores, [name]: '' }))
  }

  // Carrega o perfil uma vez, quando a página abre
  useEffect(() => {
    obterPerfil(token, utilizador.id)
      .then(setPerfil)
      .catch((erro) => setErroCarregar(erro.message))
      .finally(() => setACarregar(false))
  }, [token, utilizador.id])

  if (aCarregar) return <p className="contentor perfil__estado">A carregar o perfil…</p>
  if (erroCarregar) return <p className="contentor perfil__estado" role="alert">{erroCarregar}</p>

  const menor = calcularIdade(perfil.dataNascimento) < 18

  return (
    <section className="perfil contentor">
      <h1>O meu perfil</h1>

      {/* Mensagem de sucesso ou de erro depois de guardar */}
      {mensagem.texto && (
        <div className={`perfil__mensagem perfil__mensagem--${mensagem.tipo}`} role="status">
          {mensagem.texto}
        </div>
      )}

      <div className="perfil__cartao">
        {/* Cabeçalho do cartão: avatar com iniciais, nome e email */}
        <div className="perfil__topo">
          <div className="perfil__avatar" aria-hidden="true">{obterIniciais(perfil.nome)}</div>
          <div>
            <h2 className="perfil__nome">{perfil.nome}</h2>
            <p className="perfil__email">{perfil.email}</p>
          </div>
        </div>

        {aEditar ? (
          /* Formulário de edição */
          <form className="perfil__formulario" noValidate onSubmit={guardar}>
            <div className="campo">
              <label htmlFor="nome">Nome</label>
              <input id="nome" name="nome" value={formulario.nome} onChange={atualizarCampo} autoComplete="name" aria-invalid={Boolean(erros.nome)} />
              {erros.nome && <p className="campo__erro">{erros.nome}</p>}
            </div>
            <div className="campo">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={formulario.email} onChange={atualizarCampo} autoComplete="email" aria-invalid={Boolean(erros.email)} />
              {erros.email && <p className="campo__erro">{erros.email}</p>}
            </div>
            <div className="campo">
              <label htmlFor="dataNascimento">Data de nascimento</label>
              <input id="dataNascimento" name="dataNascimento" type="date" value={formulario.dataNascimento} onChange={atualizarCampo} aria-invalid={Boolean(erros.dataNascimento)} />
              {erros.dataNascimento && <p className="campo__erro">{erros.dataNascimento}</p>}
            </div>
            <div className="campo">
              <label htmlFor="generoId">Género</label>
              <select id="generoId" name="generoId" value={formulario.generoId ?? ''} onChange={atualizarCampo}>
                <option value="">— escolher —</option>
                {GENEROS.map((g) => <option key={g.id} value={g.id}>{g.texto}</option>)}
              </select>
            </div>
            <div className="campo">
              <label htmlFor="anoEscolaridadeId">Ano de escolaridade</label>
              <select id="anoEscolaridadeId" name="anoEscolaridadeId" value={formulario.anoEscolaridadeId ?? ''} onChange={atualizarCampo}>
                <option value="">Não se aplica</option>
                {ANOS_ESCOLARIDADE.map((a) => <option key={a.id} value={a.id}>{a.texto}</option>)}
              </select>
            </div>
            <div className="perfil__acoes">
              <button type="submit" className="botao botao--primario" disabled={aGuardar}>
                {aGuardar ? 'A guardar…' : 'Guardar alterações'}
              </button>
              <button type="button" className="botao botao--secundario" onClick={cancelarEdicao}>Cancelar</button>
            </div>
          </form>
        ) : (
        /* Dados pessoais em lista de definições (rótulo + valor) */
        <dl className="perfil__dados">
          <div><dt>Data de nascimento</dt><dd>{formatarData(perfil.dataNascimento)} ({calcularIdade(perfil.dataNascimento)} anos)</dd></div>
          <div><dt>Género</dt><dd>{textoDaOpcao(GENEROS, perfil.generoId)}</dd></div>
          <div><dt>Ano de escolaridade</dt><dd>{textoDaOpcao(ANOS_ESCOLARIDADE, perfil.anoEscolaridadeId)}</dd></div>
          <div><dt>Perfil</dt><dd className="perfil__perfil">{utilizador.perfil}</dd></div>
        </dl>
        )}

        {!aEditar && (
          <button type="button" className="botao botao--primario perfil__editar" onClick={iniciarEdicao}>
            Editar dados
          </button>
        )}

        {/* Aviso para menores: a conta depende do consentimento parental (RF03) */}
        {menor && (
          <p className="perfil__aviso">
            Como tens menos de 18 anos, a tua conta precisa do consentimento do encarregado de educação.
          </p>
        )}
      </div>
    </section>
  )
}

export default Perfil
