// Serviço do perfil: consulta e atualização dos dados do utilizador (US_B012).
// Contrato esperado do backend (com o token no cabeçalho Authorization):
//   GET /api/perfil -> { id, nome, email, dataNascimento, generoId, anoEscolaridadeId, fotoUrl }
//   PUT /api/perfil   (mesmos campos, exceto id) -> perfil atualizado
//   400 -> { erro: "..." } se algum dado for inválido
import { pedido } from './api.js'

const USAR_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

// Perfis de exemplo para o modo simulado (guardados no browser depois de editados)
const PERFIS_MOCK = {
  1: { id: 1, nome: 'Ana Silva', email: 'ana@saudeclara.pt', dataNascimento: '2010-03-14', generoId: 1, anoEscolaridadeId: 10, fotoUrl: '' },
  2: { id: 2, nome: 'Manuel Costa', email: 'manager@saudeclara.pt', dataNascimento: '1990-09-02', generoId: 2, anoEscolaridadeId: null, fotoUrl: '' },
}
const chaveMock = (id) => `saudeclara.perfil.${id}`

/** Obtém o perfil do utilizador com sessão iniciada. */
export async function obterPerfil(token, idUtilizador) {
  if (USAR_MOCK) {
    await esperar(400)
    const guardado = localStorage.getItem(chaveMock(idUtilizador))
    return guardado ? JSON.parse(guardado) : PERFIS_MOCK[idUtilizador]
  }
  return pedido('/api/perfil', { token })
}

/** Atualiza os dados do perfil e devolve o perfil já gravado. */
export async function atualizarPerfil(token, idUtilizador, dados) {
  if (USAR_MOCK) {
    await esperar(500)
    const atualizado = { ...dados, id: idUtilizador }
    localStorage.setItem(chaveMock(idUtilizador), JSON.stringify(atualizado))
    return atualizado
  }
  return pedido('/api/perfil', { metodo: 'PUT', corpo: dados, token })
}
