// Cliente HTTP da aplicação: todas as chamadas à API Flask passam por aqui.
// Assim o endereço base, os cabeçalhos e o tratamento de erros ficam num só sítio.

// Endereço base da API (vem do .env). Vazio = usa o proxy do Vite (/api).
const URL_BASE = import.meta.env.VITE_API_URL || ''

// Erro próprio para distinguir erros da API (ex.: 401) de falhas de rede.
export class ErroApi extends Error {
  constructor(mensagem, estado) {
    super(mensagem)
    this.name = 'ErroApi'
    this.estado = estado // código HTTP devolvido pela API
  }
}

/**
 * Faz um pedido à API e devolve a resposta já convertida de JSON.
 * @param {string} caminho  ex.: '/api/auth/login'
 * @param {object} opcoes   { metodo, corpo, token }
 */
export async function pedido(caminho, { metodo = 'GET', corpo, token } = {}) {
  const cabecalhos = { 'Content-Type': 'application/json' }
  // Se houver sessão iniciada, envia o token no cabeçalho Authorization
  if (token) cabecalhos.Authorization = `Bearer ${token}`

  let resposta
  try {
    resposta = await fetch(URL_BASE + caminho, {
      method: metodo,
      headers: cabecalhos,
      body: corpo ? JSON.stringify(corpo) : undefined,
    })
  } catch {
    // fetch só falha assim quando não há ligação ao servidor
    throw new ErroApi('Não foi possível contactar o servidor. Tenta novamente.', 0)
  }

  // Algumas respostas (ex.: 204) não têm corpo
  const dados = await resposta.json().catch(() => null)

  if (!resposta.ok) {
    throw new ErroApi(dados?.erro || 'Ocorreu um erro inesperado.', resposta.status)
  }
  return dados
}
