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
