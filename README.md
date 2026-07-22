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

A maioria dos pacotes usa **Stripe Payment Links** (`buy.stripe.com/...`)
diretamente no campo `paymentLink` de cada pacote em `lib/packages.ts` — o
botão liga logo para esse link, sem passar pelo servidor. Para adicionar ou
substituir um Payment Link:

1. No Dashboard da Stripe, em **Payment links**, cria (ou edita) o link do
   pacote com o preço fixo correto (one-time payment).
2. Copia o URL do link (`https://buy.stripe.com/...`) para o campo
   `paymentLink` do pacote correspondente em `lib/packages.ts`.

O pacote **Empresarial** (3717€) ainda não tem Payment Link definido — usa
o fluxo antigo de Stripe Checkout Session via API, que precisa de:

1. Uma conta Stripe com a **Secret key** (`sk_test_...` / `sk_live_...`) em
   `STRIPE_SECRET_KEY`. **Nunca** colocar esta chave no código — apenas em
   variáveis de ambiente (`.env.local` localmente, env vars do projeto na
   Vercel).
2. Um produto em **Product catalog** para o Empresarial, com o **Price ID**
   (`price_...`) copiado para `STRIPE_PRICE_EMPRESARIAL` em `.env.local`.
3. `STRIPE_STATEMENT_DESCRIPTOR` igual ao nome da marca (máx. 22
   caracteres, só letras/números/espaços). Nota: o Stripe pode restringir
   descritores personalizados por transação dependendo da configuração da
   conta — se a criação da sessão falhar por causa deste campo, remove-o de
   `app/api/checkout/route.ts`.
4. `NEXT_PUBLIC_SITE_URL` com o domínio final do site (sem `/` no fim) —
   é usado nos URLs de sucesso/cancelamento e nos links para as páginas
   legais mostrados no checkout.

Enquanto `STRIPE_SECRET_KEY` não estiver definida, o botão do Empresarial
mostra automaticamente "Reservar por email" em vez de falhar. O mesmo
fluxo (`app/api/checkout/route.ts`) serve de reserva para qualquer pacote
que não tenha `paymentLink` definido.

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
