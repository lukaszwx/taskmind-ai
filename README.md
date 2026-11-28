# TaskMind AI

Gerenciador de tarefas com interface React, API Express e integração OpenAI.

A API armazena tarefas com Mongoose e tem um serviço de integração OpenAI. O cliente Vite referencia uma API publicada no Render. Configure o endpoint de desenvolvimento antes do teste integrado.

## Execução local

```sh
npm ci
npm run dev
# Em outro terminal
cd taskmind-frontend
npm ci
npm run dev
npm run lint
npm run build
```

Crie um `.env` na raiz a partir de `.env.example` e preencha as variáveis no ambiente local. A interface referencia o backend hospedado. Teste o CRUD e a integração com o modelo com dados fictícios e um endpoint de desenvolvimento configurado.
