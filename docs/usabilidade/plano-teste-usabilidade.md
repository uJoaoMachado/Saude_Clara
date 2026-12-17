# Plano de teste de usabilidade do protótipo (US_B020)

**Projeto:** Saúde-Clara (ALFAS) · **Sprint:** B · **Responsável:** Vasco Martins

## 1. Objetivo
Verificar se jovens do 3.º ciclo e do secundário conseguem, sem ajuda, entrar na
plataforma, navegar pelo menu e consultar/editar o seu perfil, e recolher sugestões
de melhoria antes da Sprint C.

## 2. O que se testa
Protótipo React das US_B004 (estrutura e navegação), US_B006 (login) e US_B008 (perfil),
a correr em modo simulado (`VITE_USE_MOCK=true`), em computador.

## 3. Participantes
- 5 participantes (com 5 pessoas já se encontra a maioria dos problemas de usabilidade).
- Perfil: alunos entre o 7.º e o 12.º ano; todos os testes em computador.
- **Menores de 18 anos:** só participam com autorização escrita do encarregado de
  educação (coerente com o RF03). Não se recolhem dados pessoais reais: usa-se a conta
  de teste `ana@saudeclara.pt`.

## 4. Tarefas
| # | Tarefa dada ao participante | Sucesso quando… |
|---|---|---|
| T1 | "Entra na plataforma com esta conta." (email + palavra-passe dados em papel) | Chega à página inicial com "Olá, Ana" no menu |
| T2 | "Tenta entrar com a palavra-passe errada. O que te diz o site?" | Lê e explica a mensagem de erro |
| T3 | "Vai ao teu perfil e diz em que ano de escolaridade estás." | Abre o perfil e lê o valor certo |
| T4 | "Muda o teu ano de escolaridade para o 11.º ano e guarda." | Vê a mensagem "Os teus dados foram atualizados." |
| T5 | "Imagina que estás no telemóvel: abre o menu e vai às Notícias." (com a janela do browser estreita) | Usa o botão ☰ e escolhe Notícias |
| T6 | "Sai da tua conta." | Volta a ver o botão "Entrar" |

## 5. Métricas
- **Taxa de sucesso** por tarefa (concluída sem ajuda / com ajuda / não concluída).
- **Tempo** por tarefa (cronometrado pelo observador).
- **Número de erros** (cliques errados, hesitações longas > 10 s).
- **Satisfação:** questionário SUS no fim (ver `questionario-SUS.md`), objetivo ≥ 68 pontos.
- **Comentários** do participante (método "pensar em voz alta").

## 6. Procedimento (≈ 15 min por participante)
1. Explicar o objetivo: "estamos a testar o site, não a ti".
2. Pedir que pense em voz alta enquanto faz as tarefas.
3. Ler cada tarefa, uma de cada vez, sem dar pistas.
4. O observador regista cada participante na `folha-observador.md` e no fim passa os totais para `registo-resultados.md`.
5. No fim, preencher o questionário SUS e perguntar: "O que mudavas primeiro?".

## 7. Equipa no teste
- **Moderador:** lê as tarefas e conduz a sessão.
- **Observador:** cronometra e regista sucesso, erros e comentários.

## 8. Resultados esperados
Lista de problemas encontrados, ordenada por gravidade (alta / média / baixa), e as
alterações propostas para a Sprint C. Os resultados entram na apresentação da sprint
review (US_B018).
