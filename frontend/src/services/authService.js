// Serviço de autenticação: fala com o endpoint de login da API (US_B011).
// Contrato esperado do backend:
//   POST /api/auth/login  { email, password }
//   200 -> { token, utilizador: { id, nome, email, perfil } }
//   401 -> { erro: "Email ou palavra-passe incorretos." }
import { pedido, ErroApi } from './api.js'

// Modo simulado: permite testar o login antes de a API Flask estar pronta.
const USAR_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

// Utilizadores fictícios para o modo simulado (dados de exemplo, não reais).
const UTILIZADORES_MOCK = [
  { id: 1, nome: 'Ana Silva', email: 'ana@saudeclara.pt', password: 'Saude123!', perfil: 'registado' },
  { id: 2, nome: 'Manuel Costa', email: 'manager@saudeclara.pt', password: 'Manager123!', perfil: 'manager' },
]

// Simula o tempo de resposta de um servidor real.
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

/**
 * Valida as credenciais e devolve { token, utilizador }.
 * Lança ErroApi se o email ou a palavra-passe estiverem errados.
 */
export async function login(email, password) {
  if (USAR_MOCK) {
    await esperar(600)
    const encontrado = UTILIZADORES_MOCK.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password,
    )
    if (!encontrado) throw new ErroApi('Email ou palavra-passe incorretos.', 401)
    // Nunca devolver a palavra-passe para o resto da aplicação
    const { password: _omitida, ...utilizador } = encontrado
    return { token: `mock-token-${utilizador.id}`, utilizador }
  }

  return pedido('/api/auth/login', { metodo: 'POST', corpo: { email, password } })
}
