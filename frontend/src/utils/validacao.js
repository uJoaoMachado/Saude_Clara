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
