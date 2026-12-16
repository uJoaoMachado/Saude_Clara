# Frontend — Saúde-Clara (React + Vite)

Aplicação cliente da plataforma Saúde-Clara (US_B004).

## Requisitos
- Node.js 20 ou superior

## Como correr
```bash
cd frontend
npm install          # instala as dependências (cria o package-lock.json)
cp .env.example .env # configura a API e o modo de dados simulados
npm run dev          # abre em http://localhost:5173
```

`npm run build` gera a versão de produção na pasta `dist/`.

## Estrutura
```
frontend/
├── index.html              # página HTML base (div #root)
├── vite.config.js          # Vite + proxy /api para o Flask (porta 5000)
└── src/
    ├── main.jsx            # ponto de entrada (BrowserRouter)
    ├── App.jsx             # rotas da aplicação
    ├── styles/global.css   # variáveis de cor, tipografia e botões
    ├── components/layout/  # Header, NavBar, Footer e Layout
    └── pages/              # uma pasta/ficheiro por página
```

## Login (US_B006)
A página `/login` usa `services/authService.js`. Enquanto a API de login (US_B011)
não estiver pronta, com `VITE_USE_MOCK=true` no `.env` podes entrar com:

| Email | Palavra-passe | Perfil |
|---|---|---|
| ana@saudeclara.pt | Saude123! | Utilizador registado |
| manager@saudeclara.pt | Manager123! | Manager |

Quando o backend estiver pronto, basta pôr `VITE_USE_MOCK=false`. O frontend
espera `POST /api/auth/login` com `{ email, password }` e a resposta
`{ token, utilizador: { id, nome, email, perfil } }` (ou `401` com `{ erro }`).

## Perfil (US_B008)
A página `/perfil` só abre com sessão iniciada (`components/auth/RotaProtegida.jsx`).
Mostra os dados do utilizador e permite editá-los (nome, email, data de nascimento,
género e ano de escolaridade). Usa `services/perfilService.js`, que espera da API (US_B012):

- `GET /api/perfil` → `{ id, nome, email, dataNascimento, generoId, anoEscolaridadeId, fotoUrl }`
- `PUT /api/perfil` com os mesmos campos → perfil atualizado (ou `400` com `{ erro }`)

No modo simulado as alterações ficam guardadas no `localStorage` do browser.
