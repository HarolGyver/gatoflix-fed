# GatoFlix Front-end (`gatoflix-fed`)

Front-end oficial da plataforma de streaming **GatoFlix**, construído com **Next.js (App Router)**, **React**, **TypeScript** e **Tailwind CSS**, com deploy contínuo na **Vercel**.

## Stack

- **Framework:** [Next.js 16](https://nextjs.org) (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI:** [React 19](https://react.dev)
- **Linguagem:** [TypeScript 5](https://www.typescriptlang.org) (`strict: true`)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/turbopack`
- **Qualidade de código:** ESLint (flat config) + Prettier + `prettier-plugin-tailwindcss` + `eslint-config-prettier`
- **Hospedagem / Deploy:** [Vercel](https://vercel.com)

## Pré-requisitos

- Node.js 20+ (recomendado Node.js 24 LTS)
- npm 10+

## Como rodar localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts disponíveis

| Comando                | Descrição                                                               |
| ---------------------- | ----------------------------------------------------------------------- |
| `npm run dev`          | Inicia o servidor de desenvolvimento com Turbopack                      |
| `npm run build`        | Gera o build de produção                                                |
| `npm run start`        | Inicia o servidor em modo produção                                      |
| `npm run lint`         | Executa a verificação de lint com ESLint                                |
| `npm run format`       | Formata o código com Prettier (incluindo ordenação de classes Tailwind) |
| `npm run format:check` | Verifica se todos os arquivos estão formatados conforme o Prettier      |

## Estrutura principal

```text
gatoflix-fed/
├── app/                # Rotas, layouts, páginas e estilos globais (App Router)
├── public/             # Arquivos estáticos
├── eslint.config.mjs   # Configuração do ESLint (flat config + Prettier)
├── next.config.ts      # Configuração do Next.js e Turbopack
├── .prettierrc         # Configuração do Prettier + plugin Tailwind CSS
└── tsconfig.json       # Configuração do TypeScript
```

## Deploy na Vercel

O projeto está vinculado à Vercel como `harolgyver/gatoflix-fed`:

```bash
# Deploy de preview
vercel

# Deploy em produção
vercel --prod
```
