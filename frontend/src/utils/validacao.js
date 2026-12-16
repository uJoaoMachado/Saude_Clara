// Funções de validação reutilizáveis nos formulários (login, registo, perfil).
// Cada função devolve uma mensagem de erro em texto, ou '' se estiver tudo bem.

// Formato simples de email: algo@algo.dominio
const PADRAO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validarEmail(email) {
  if (!email.trim()) return 'Indica o teu email.'
  if (!PADRAO_EMAIL.test(email.trim())) return 'O email não parece válido (ex.: nome@escola.pt).'
  return ''
}

export function validarPalavraPasse(password) {
  if (!password) return 'Indica a tua palavra-passe.'
  return ''
}

export function validarNome(nome) {
  if (!nome.trim()) return 'Indica o teu nome.'
  if (nome.trim().length < 3) return 'O nome deve ter pelo menos 3 letras.'
  return ''
}

/** A data de nascimento é obrigatória e não pode ser no futuro. */
export function validarDataNascimento(data) {
  if (!data) return 'Indica a tua data de nascimento.'
  if (new Date(data) > new Date()) return 'A data de nascimento não pode ser no futuro.'
  return ''
}
