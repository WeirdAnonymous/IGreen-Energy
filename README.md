# iGreen Energy — Conexões

Plataforma independente de apresentação das Conexões iGreen, com assistente Sol, comparador, simulador e central de conhecimento.

## Stack
- TanStack Start, React e TypeScript
- Vite + Nitro para implantação no Vercel
- Supabase para banco de dados e autenticação (configurado pelo proprietário)
- Sol com integração de IA configurável por endpoint compatível com Chat Completions; nenhum provedor vem conectado por padrão

## Desenvolvimento local

Requisitos: Node.js 20+ ou Bun.

```bash
npm install
cp .env.example .env
npm run dev
```

A aplicação pública pode ser explorada sem configurar IA, mas a Sol só gera respostas depois que um provedor compatível e o banco de dados forem configurados.

## Variáveis de ambiente

Veja `.env.example`. Nunca coloque chaves privadas em variáveis `VITE_` nem envie `.env` ao GitHub.

## Banco de dados

Configure um projeto Supabase próprio e aplique as migrações em `drizzle/migrations/`. Para executar migrações via Drizzle, configure `DATABASE_URL` com a URL PostgreSQL de conexão direta. A chave `SUPABASE_SERVICE_ROLE_KEY` deve existir apenas no servidor.

## Sol / IA

A Sol usa um endpoint HTTP compatível com Chat Completions. Configure `SOL_AI_BASE_URL`, `SOL_AI_API_KEY` e `SOL_AI_MODEL` no servidor. O endpoint deve aceitar `POST /chat/completions` com `stream: true` e eventos SSE no formato `choices[0].delta.content`. Isso permite escolher um provedor compatível sem acoplar o projeto a um editor ou a uma empresa específica.

## Implantação no Vercel

1. Envie o projeto para um repositório Git.
2. Importe o repositório no Vercel.
3. Configure as variáveis de ambiente do `.env.example` no painel do Vercel.
4. Configure o Supabase e aplique as migrações.
5. Configure o provedor de IA compatível para habilitar a Sol.
6. Faça o deploy. O `vercel.json` identifica o framework TanStack Start.

## Testes

```bash
npm test
npm run lint
npm run build
```
