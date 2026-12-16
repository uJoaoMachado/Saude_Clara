import { GENEROS, ANOS_ESCOLARIDADE } from '../constants/opcoes.js'

// Regras do endpoint Flask: idade mínima 13, consentimento abaixo dos 16.
export function calcularIdade(data, hoje = new Date().toISOString().slice(0, 10)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return null
  const nascimento = new Date(`${data}T00:00:00Z`)
  if (Number.isNaN(nascimento.getTime()) || nascimento.toISOString().slice(0, 10) !== data || data > hoje) return null
  return Number(hoje.slice(0, 4)) - Number(data.slice(0, 4)) - Number(hoje.slice(5) < data.slice(5))
}
export function precisaConsentimento(idade) {
  return idade !== null && idade >= 13 && idade < 16
}
export function validarRegisto(dados, hoje) {
  const erros = {}
  const idade = calcularIdade(dados.dataNascimento, hoje)
  if (dados.nome.trim().length < 2 || dados.nome.trim().length > 100) erros.nome = 'Indica um nome entre 2 e 100 caracteres.'
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(dados.email.trim()) || dados.email.trim().length > 254) erros.email = 'Indica um email válido.'
  if (dados.password.length < 8 || !/[A-Za-z]/.test(dados.password) || !/\d/.test(dados.password)) erros.password = 'Usa pelo menos 8 caracteres, com letras e números.'
  if (dados.password !== dados.confirmacao) erros.confirmacao = 'As palavras-passe não coincidem.'
  if (idade === null || idade > 120) erros.dataNascimento = 'Indica uma data de nascimento válida.'
  else if (idade < 13) erros.dataNascimento = 'É preciso ter pelo menos 13 anos.'
  if (!ANOS_ESCOLARIDADE.some(o => o.id === Number(dados.anoEscolaridadeId))) erros.anoEscolaridadeId = 'Seleciona o ano de escolaridade.'
  if (dados.generoId && !GENEROS.some(o => o.id === Number(dados.generoId))) erros.generoId = 'Seleciona uma opção válida.'
  if (precisaConsentimento(idade) && dados.consentimentoParental !== true) erros.consentimentoParental = 'É necessário o consentimento do encarregado de educação.'
  return erros
}
export function corpoRegisto(dados, hoje) {
  return { nome: dados.nome.trim(), email: dados.email.trim().toLowerCase(), password: dados.password,
    dataNascimento: dados.dataNascimento, generoId: dados.generoId ? Number(dados.generoId) : null,
    anoEscolaridadeId: Number(dados.anoEscolaridadeId),
    consentimentoParental: precisaConsentimento(calcularIdade(dados.dataNascimento, hoje)) && dados.consentimentoParental === true }
}
