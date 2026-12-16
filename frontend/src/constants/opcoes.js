// Listas de opções usadas nos formulários de perfil e registo.
// Correspondem às tabelas genders e schoolyears do Modelo Relacional (Sprint A).

export const GENEROS = [
  { id: 1, texto: 'Feminino' },
  { id: 2, texto: 'Masculino' },
  { id: 3, texto: 'Outro' },
  { id: 4, texto: 'Prefiro não dizer' },
]

export const ANOS_ESCOLARIDADE = [
  { id: 7, texto: '7.º ano' },
  { id: 8, texto: '8.º ano' },
  { id: 9, texto: '9.º ano' },
  { id: 10, texto: '10.º ano' },
  { id: 11, texto: '11.º ano' },
  { id: 12, texto: '12.º ano' },
]

/** Devolve o texto de uma opção a partir do id (ou '—' se não existir). */
export function textoDaOpcao(lista, id) {
  return lista.find((opcao) => opcao.id === Number(id))?.texto ?? '—'
}
