// Contexto de autenticação: partilha o utilizador com sessão iniciada com
// toda a aplicação (cabeçalho, página de perfil, rotas protegidas, ...).
import { createContext, useContext, useState } from 'react'
import * as authService from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // sessao: { token, utilizador } ou null. Começa com o que estiver guardado,
  // para o utilizador não perder a sessão ao recarregar a página.
  const [sessao, setSessao] = useState(() => authService.obterSessao())

  /** Inicia sessão: valida na API, guarda e atualiza o estado. */
  async function entrar(email, password, lembrar) {
    const novaSessao = await authService.login(email, password)
    authService.guardarSessao(novaSessao, lembrar)
    setSessao(novaSessao)
    return novaSessao.utilizador
  }

  /** Termina sessão: apaga os dados guardados e limpa o estado. */
  function sair() {
    authService.terminarSessao()
    setSessao(null)
  }

  const valor = {
    utilizador: sessao?.utilizador ?? null,
    token: sessao?.token ?? null,
    autenticado: Boolean(sessao),
    entrar,
    sair,
  }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

/** Hook para usar o contexto: const { utilizador, entrar, sair } = useAuth() */
export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth tem de ser usado dentro de <AuthProvider>')
  return contexto
}
