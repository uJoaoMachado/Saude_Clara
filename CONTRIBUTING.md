# Guia de contribuição — Saúde-Clara

## Branches
- `main`: código revisto e estável; protegida contra pushes diretos.
- `feature/US_Bxxx-descricao`: uma branch por User Story (ex.: `feature/US_B010-registo`).
- `fix/<descricao-curta>`: correção.
- `docs/<descricao-curta>`: documentação.

## Processo de PR
1. Cada US tem uma issue com responsável e tamanho (XS–XL).
2. Criar a branch a partir de `main`, alterar e testar localmente.
3. Abrir Pull Request para `main`, a referenciar a issue (ex.: `Closes #31`).
4. São precisas **2 aprovações** de outros elementos da equipa (o autor não aprova a própria PR); resolver os comentários.
5. O CI (`.github/workflows/ci.yml`) tem de passar: `npm ci`, `npm test` e `npm run build` no frontend; `ruff`, `compileall` e `pytest` no backend.
6. Fazer o merge com **Create a merge commit** (não squash). Se duas PRs dependem uma da outra, fazer merge pela ordem de dependência e apagar a branch depois de cada merge, para o GitHub passar a base da PR seguinte para `main`.
7. Para entregas, criar a tag da sprint (ex.: `sprint-b`).

## Convenções
Commits: `docs:`, `feat:`, `fix:`, `style:`, `test:`, `chore:`, com descrição clara e referência à issue, ex.: `feat: endpoint de registo (#31)`.

## Antes de abrir a PR
- Backend: `cd backend && ruff check . && python -m pytest`
- Frontend: `cd frontend && npm test && npm run build`
- Não incluir `.env`, ficheiros `.db`, `node_modules/` nem palavras-passe reais.

## Enviar ficheiros pelo site do GitHub
1. Escolher a branch certa **antes** de carregar em Add file → Upload files.
2. Arrastar a pasta de topo (`frontend` ou `backend`), nunca os ficheiros soltos nem uma pasta com outro nome.
3. Confirmar que os caminhos na lista começam por `frontend/...` ou `backend/...`.
4. Escolher **Commit directly to the ... branch**.

## Configurações manuais no GitHub
Em Settings > Branches / Rulesets: proteger `main`, exigir PR, duas aprovações e os checks do CI, impedir force push e apagar branches depois do merge. Em Settings > Collaborators: adicionar colegas e docente.
