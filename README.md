# LaunchForge — landing page de serviço produtizado

One-page em Next.js (App Router) + Tailwind CSS para vender, a preço fixo,
um serviço de criação de landing pages, com checkout via Stripe e páginas
legais (Termos, Privacidade, Reembolsos) prontas para revisão do Stripe.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS + `@tailwindcss/typography`
- Stripe Checkout (Payment Sessions)
- Resend (opcional, para o formulário de contacto)

## Começar

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Configurar o Stripe

1. Cria uma conta Stripe (ou usa uma existente) e ativa o modo de teste.
2. Em **Product catalog**, cria um produto para cada um dos 8 pacotes
   definidos em `lib/packages.ts` (Cartão Digital, Brevemente, Landing
   Express, Landing Simples, Essencial, Standard, Profissional, Empresarial)
   com o respetivo preço fixo (one-time payment).
3. Copia o **Price ID** (`price_...`) de cada produto para `.env.local`,
   usando o nome de variável indicado em `priceEnvVar` de cada pacote:

   ```
   STRIPE_PRICE_CARTAO_DIGITAL=price_...
   STRIPE_PRICE_BREVEMENTE=price_...
   STRIPE_PRICE_EXPRESS=price_...
   STRIPE_PRICE_SIMPLES=price_...
   STRIPE_PRICE_ESSENCIAL=price_...
   STRIPE_PRICE_STANDARD=price_...
   STRIPE_PRICE_PROFISSIONAL=price_...
   STRIPE_PRICE_EMPRESARIAL=price_...
   ```

4. Copia a **Secret key** (`sk_test_...` / `sk_live_...`) para
   `STRIPE_SECRET_KEY`. **Nunca** colocar esta chave no código — apenas em
   variáveis de ambiente (`.env.local` localmente, env vars do projeto na
   Vercel).
5. Define `STRIPE_STATEMENT_DESCRIPTOR` igual ao nome da marca (máx. 22
   caracteres, só letras/números/espaços). Nota: o Stripe pode restringir
   descritores personalizados por transação dependendo da configuração da
   conta — se a criação da sessão falhar por causa deste campo, remove-o de
   `app/api/checkout/route.ts`.
6. Define `NEXT_PUBLIC_SITE_URL` com o domínio final do site (sem `/` no
   fim) — é usado nos URLs de sucesso/cancelamento e nos links para as
   páginas legais mostrados no checkout.

O endpoint `app/api/checkout/route.ts` cria uma Stripe Checkout Session por
pacote e mostra, no ecrã de pagamento, links para `/termos`,
`/privacidade` e `/reembolsos`.

## Formulário de contacto (opcional)

Por omissão, as mensagens do formulário de contacto são apenas registadas
nos logs do servidor (continua a funcionar, sem configuração extra). Para
enviar emails de verdade:

1. Cria conta em [resend.com](https://resend.com) e gera uma API key.
2. Define em `.env.local`:

   ```
   RESEND_API_KEY=re_...
   CONTACT_EMAIL=launchforgehelps@gmail.com
   CONTACT_FROM_EMAIL=onboarding@resend.dev
   ```

## Antes de publicar — informação que tens de substituir

⚠️ Estes dados aparecem no rodapé e nas páginas legais, e são o tipo de
informação que o Stripe valida ao rever a conta:

- `lib/site.ts` — `legalName` (nome legal da empresa/titular + NIF/NIPC),
  `legalAddress` (endereço fiscal) e `email` de contacto.
- Revê o texto de `/termos`, `/privacidade` e `/reembolsos` e ajusta
  percentagens, prazos e jurisdição conforme a tua situação real — os
  valores incluídos são um ponto de partida razoável, não aconselhamento
  jurídico.
- `lib/packages.ts` — nomes, preços, entregáveis, prazos e nº de revisões
  de cada pacote.

## Deploy na Vercel

1. Faz push do repositório para o GitHub (ou usa `vercel` CLI diretamente).
2. Importa o projeto na [Vercel](https://vercel.com/new).
3. Em **Environment Variables**, adiciona todas as variáveis de
   `.env.local.example` com os valores reais (produção usa chaves
   `sk_live_...` e `price_...` do modo live do Stripe).
4. Faz deploy. O site fica acessível via HTTPS, sem necessidade de login.

## Estrutura

```
app/
  page.tsx              → homepage (one-page)
  termos/page.tsx        → Termos de Serviço
  privacidade/page.tsx   → Política de Privacidade
  reembolsos/page.tsx    → Política de Reembolso e Cancelamento
  api/checkout/route.ts  → cria Stripe Checkout Session
  api/contact/route.ts   → processa o formulário de contacto
components/              → secções e componentes de UI
lib/
  site.ts                → dados da marca/negócio
  packages.ts            → conteúdo e preços dos pacotes
  stripe.ts              → cliente Stripe
```
