# iGreen project notes

## Architecture
- Independent TanStack Start + React + TypeScript application.
- Vercel deployment uses Nitro; no visual-builder runtime or editor integration is required.
- Supabase is a separately managed database/auth service. Keep service-role keys server-only.
- Sol uses a provider-neutral OpenAI-compatible HTTP interface configured only through server environment variables. No AI provider is bundled or selected by default.

## Security and privacy
- Keep Sol conversations in private server-only tables. Authorize every read/write with the hashed opaque HttpOnly session cookie.
- Never expose Supabase service-role keys or AI provider credentials to browser code.
- Require same-origin validation for mutations.
- Keep approved commercial material as the only source for iGreen prices, terms, availability and product claims.
- Do not request CPF, documents, invoices or banking information in the public Sol chat.
- Keep analytics anonymous and opt-in where applicable.

## Development rules
- Run `npm test`, `npm run lint`, and `npm run build` before release.
- Keep customer-facing pages in distinct routes and preserve the shared header/footer.
- Keep source PDFs as asset pointers; do not commit secrets or production environment files.
- Database changes belong in versioned `drizzle/migrations/` files.
