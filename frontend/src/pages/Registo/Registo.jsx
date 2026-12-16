import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GENEROS, ANOS_ESCOLARIDADE } from '../../constants/opcoes.js'
import { calcularIdade, precisaConsentimento, validarRegisto, corpoRegisto } from '../../utils/registo.js'
import { registar } from '../../services/authService.js'
import '../Login/Login.css'
import './Registo.css'

const inicial = { nome: '', email: '', password: '', confirmacao: '', dataNascimento: '', generoId: '', anoEscolaridadeId: '', consentimentoParental: false }

export default function Registo() {
  const [dados, setDados] = useState(inicial)
  const [erros, setErros] = useState({})
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState('')
  const [resultado, setResultado] = useState(null)
  const menor = precisaConsentimento(calcularIdade(dados.dataNascimento))
  function alterar(e) {
    const { name, value, checked, type } = e.target
    setDados(d => ({ ...d, [name]: type === 'checkbox' ? checked : value, ...(name === 'dataNascimento' ? { consentimentoParental: false } : {}) }))
    setErros({})
    setErro('')
  }
  async function submeter(e) {
    e.preventDefault()
    if (ocupado) return
    const falhas = validarRegisto(dados)
    setErros(falhas)
    setErro('')
    if (Object.keys(falhas).length) return
    setOcupado(true)
    try {
      setResultado(await registar(corpoRegisto(dados)))
      setDados(inicial)
    } catch (e) { setErro(e.message) }
    finally { setOcupado(false) }
  }
  function campo(name, label, type, autoComplete) {
    return <div className="campo"><label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} autoComplete={autoComplete} value={dados[name]} onChange={alterar} required aria-invalid={Boolean(erros[name])} aria-describedby={erros[name] ? `erro-${name}` : undefined} />
      {erros[name] && <p className="campo__erro" id={`erro-${name}`}>{erros[name]}</p>}</div>
  }
  function opcao(name, label, lista, obrigatorio) {
    return <div className="campo"><label htmlFor={name}>{label}</label><select id={name} name={name} value={dados[name]} onChange={alterar} required={obrigatorio} aria-invalid={Boolean(erros[name])} aria-describedby={erros[name] ? `erro-${name}` : undefined}>
      <option value="">Seleciona uma opção</option>{lista.map(o => <option key={o.id} value={o.id}>{o.texto}</option>)}
      </select>{erros[name] && <p className="campo__erro" id={`erro-${name}`}>{erros[name]}</p>}</div>
  }
  return <section className="login registo"><div className="login__cartao">
    <aside className="login__painel"><span className="login__simbolo" aria-hidden="true">♥</span><h2>Bem-vindo à Saúde-Clara!</h2><p>Aprende mais sobre saúde, ao teu ritmo.</p></aside>
    <div className="login__formulario"><h1>Criar conta</h1>
      {resultado ? <div role="status"><p>{resultado.message}</p><Link className="botao botao--primario" to="/login">Ir para o login</Link></div> : <>
        <p className="login__subtitulo">Preenche os teus dados. Todos os campos são obrigatórios, exceto o género.</p>
        {erro && <div className="login__alerta" role="alert">{erro}</div>}
        <form noValidate onSubmit={submeter}><fieldset disabled={ocupado}>
          {campo('nome', 'Nome', 'text', 'name')}{campo('email', 'Email', 'email', 'email')}
          {campo('dataNascimento', 'Data de nascimento', 'date', 'bday')}
          {opcao('anoEscolaridadeId', 'Ano de escolaridade', ANOS_ESCOLARIDADE, true)}
          {opcao('generoId', 'Género (opcional)', GENEROS, false)}
          {campo('password', 'Palavra-passe', 'password', 'new-password')}{campo('confirmacao', 'Confirmar palavra-passe', 'password', 'new-password')}
          {menor && <div className="registo__consentimento"><p>Entre os 13 e os 15 anos é necessário o consentimento do encarregado de educação.</p><label><input type="checkbox" name="consentimentoParental" checked={dados.consentimentoParental} onChange={alterar} required aria-describedby="erro-consentimento" /> Confirmo que tenho o consentimento do meu encarregado de educação.</label><p id="erro-consentimento" className="campo__erro">{erros.consentimentoParental}</p></div>}
          {Object.keys(erros).length > 0 && <p role="alert" className="campo__erro">Corrige os campos assinalados.</p>}
          <button className="botao botao--primario login__entrar" disabled={ocupado} type="submit">{ocupado ? 'A criar conta…' : 'Criar conta'}</button>
        </fieldset></form><p className="login__registo">Já tens conta? <Link to="/login">Entrar</Link></p>
      </>}
    </div></div></section>
}
