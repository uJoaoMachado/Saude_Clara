# Saúde-Clara — Plataforma de Literacia em Saúde para Jovens

**Projeto Integrador — Sistemas Multimédia I | ISTEC Porto | 2026/2027**

## Sobre o projeto
A Saúde-Clara é uma plataforma web de literacia em saúde dirigida principalmente a jovens do 3.º ciclo e do ensino secundário, pedida pelo consórcio **ALFAS**. Prevê webinars, workshops, biblioteca virtual, notícias e agenda de atividades.

Os utilizadores registados podem inscrever-se em recursos formativos, responder a um questionário inicial e a um final, consultar resultados e obter badges e certificados.

## Tecnologias
- **Frontend:** React (Vite)
- **Backend:** Python com Flask (API REST com JWT)
- **Base de dados:** SQLite simples, com dados de exemplo, criada automaticamente no primeiro arranque. A base de dados completa é trabalhada noutra unidade curricular, por isso aqui só existem as tabelas usadas na plataforma.

## Organização do repositório
```text
├── frontend/           # Aplicação React
├── backend/            # API Flask, esquema e dados de exemplo (SQLite)
├── docs/               # Documentação (ex.: teste de usabilidade)
├── .github/workflows/  # CI (build, lint e testes)
├── CONTRIBUTING.md     # Branches, commits e Pull Requests
└── README.md
```

## Como executar
**Backend** (http://localhost:5000):
```bash
cd backend
pip install -r requirements.txt
python app.py
python -m pytest        # testes
```
**Frontend** (http://localhost:5173):
```bash
cd frontend
npm install
npm run dev
npm test                # testes
```
Documentação da API: [backend/API_DOCS.md](backend/API_DOCS.md). Contas de teste: ver a secção 3 desse ficheiro.

## Perfis
- **Convidado:** consulta conteúdos públicos e efetua registo.
- **Utilizador registado:** inscreve-se em recursos, responde a questionários e consulta recompensas.
- **Manager:** gere conteúdos formativos, questionários e estatísticas.
- **Administrador:** gere também utilizadores, perfis, estados de conta e permissões.

## Estado
- **Sprint A:** planeamento, requisitos, casos de uso, modelo de domínio e repositório.
- **Sprint B:** protótipo UI/UX (Figma), frontend base (login, registo, perfil e páginas públicas), API (registo, login, perfil e métricas), dados de exemplo, testes automáticos, CI e plano de teste de usabilidade.

## Equipa
João Machado, Gabriel Correia, Vasco Martins, Miguel Meira e Rafael Costa.

## Colaboração
Ver [CONTRIBUTING.md](CONTRIBUTING.md).

## Privacidade e segurança
Não publicar palavras-passe, chaves de API, tokens, dados pessoais reais nem ficheiros `.env`. As contas de `backend/database/seed.py` são fictícias, só para desenvolvimento.
