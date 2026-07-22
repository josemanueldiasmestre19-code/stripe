export type PackageId =
  | "cartao-digital"
  | "menu-digital"
  | "brevemente"
  | "pagina-evento"
  | "express"
  | "simples"
  | "essencial"
  | "standard"
  | "profissional"
  | "empresarial";

export interface ServicePackage {
  id: PackageId;
  name: string;
  price: string;
  priceSuffix: string;
  description: string;
  deliverables: string[];
  deliveryTime: string;
  revisions: string;
  highlight: boolean;
  ctaLabel: string;
  /** Nome da variável de ambiente que contém o Price ID do Stripe (usado apenas se não houver paymentLink). */
  priceEnvVar: string;
  /** Stripe Payment Link direto (buy.stripe.com/...). Quando definido, o botão liga diretamente para aqui. */
  paymentLink?: string;
}

export const packages: ServicePackage[] = [
  {
    id: "cartao-digital",
    name: "Cartão Digital",
    price: "16€",
    priceSuffix: "pagamento único",
    description:
      "Uma página simples com os teus links e contactos essenciais, pronta em 2 dias.",
    deliverables: [
      "1 página estilo link-in-bio",
      "Personalização de cores, logótipo e texto",
      "Link direto para WhatsApp/email",
      "Deploy incluído (subdomínio)",
    ],
    deliveryTime: "2 dias úteis",
    revisions: "Sem revisões incluídas",
    highlight: false,
    ctaLabel: "Reservar — 16€",
    priceEnvVar: "STRIPE_PRICE_CARTAO_DIGITAL",
    paymentLink: "https://buy.stripe.com/eVq7sMeoUgq4b1n8Yh9R606",
  },
  {
    id: "menu-digital",
    name: "Menu Digital",
    price: "17€",
    priceSuffix: "pagamento único",
    description:
      "Página de menu digital para cafés, restaurantes e bares, sempre atualizada, sem custos de impressão.",
    deliverables: [
      "1 página de menu digital (mobile-first)",
      "QR code pronto a imprimir",
      "Organização por categorias (pratos, bebidas, etc.)",
      "Deploy incluído (subdomínio)",
    ],
    deliveryTime: "2 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 17€",
    priceEnvVar: "STRIPE_PRICE_MENU_DIGITAL",
    paymentLink: "https://buy.stripe.com/cNidRagx22zec5rfmF9R605",
  },
  {
    id: "brevemente",
    name: "Brevemente",
    price: "26€",
    priceSuffix: "pagamento único",
    description:
      "Página \"em breve\" para captar interesse antes do lançamento do teu projeto.",
    deliverables: [
      "1 página \"Em breve\"",
      "Formulário de lista de espera",
      "Contagem decrescente (opcional)",
      "Otimização SEO básica",
    ],
    deliveryTime: "2 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 26€",
    priceEnvVar: "STRIPE_PRICE_BREVEMENTE",
    paymentLink: "https://buy.stripe.com/dRm6oI4Okfm06L78Yh9R607",
  },
  {
    id: "pagina-evento",
    name: "Página de Evento",
    price: "37€",
    priceSuffix: "pagamento único",
    description:
      "Uma página dedicada ao teu evento — casamento, workshop ou lançamento — com toda a informação num só lugar.",
    deliverables: [
      "1 página de evento (data, local, programa)",
      "Formulário de confirmação de presença (RSVP)",
      "Mapa de localização incorporado",
      "Design responsivo",
    ],
    deliveryTime: "3 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 37€",
    priceEnvVar: "STRIPE_PRICE_PAGINA_EVENTO",
    paymentLink: "https://buy.stripe.com/5kQ7sMdkQ2ze8Tfa2l9R604",
  },
  {
    id: "express",
    name: "Landing Express",
    price: "57€",
    priceSuffix: "pagamento único",
    description:
      "Uma landing page rápida e direta para campanhas ou para testar uma ideia.",
    deliverables: [
      "1 página (até 2 secções)",
      "Design responsivo",
      "Formulário de contacto simples",
      "Deploy incluído",
    ],
    deliveryTime: "3 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 57€",
    priceEnvVar: "STRIPE_PRICE_EXPRESS",
    paymentLink: "https://buy.stripe.com/cNifZibcI4Hm5H3eiB9R603",
  },
  {
    id: "simples",
    name: "Landing Simples",
    price: "77€",
    priceSuffix: "pagamento único",
    description:
      "Uma página um pouco mais completa, ideal para apresentar um serviço ou produto.",
    deliverables: [
      "1 página (até 3 secções)",
      "Design responsivo",
      "Formulário de contacto funcional",
      "Otimização SEO básica",
    ],
    deliveryTime: "3 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 77€",
    priceEnvVar: "STRIPE_PRICE_SIMPLES",
    paymentLink: "https://buy.stripe.com/9B6fZibcIa1G0mJfmF9R608",
  },
  {
    id: "essencial",
    name: "Essencial",
    price: "137€",
    priceSuffix: "pagamento único",
    description:
      "Para quem precisa de uma presença online simples e profissional, rápido.",
    deliverables: [
      "1 página (até 4 secções)",
      "Design responsivo (mobile, tablet, desktop)",
      "Formulário de contacto funcional",
      "Otimização SEO básica (metadados, sitemap)",
      "Deploy incluído (Vercel ou domínio fornecido)",
    ],
    deliveryTime: "4 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 137€",
    priceEnvVar: "STRIPE_PRICE_ESSENCIAL",
    paymentLink: "https://buy.stripe.com/3cI6oIcgM4Hm9XjeiB9R609",
  },
  {
    id: "standard",
    name: "Standard",
    price: "197€",
    priceSuffix: "pagamento único",
    description:
      "Mais secções e ferramentas de análise para começares a medir resultados.",
    deliverables: [
      "Tudo o que está incluído no Essencial",
      "1 página (até 5 secções)",
      "Integração com Google Analytics",
      "Configuração do domínio próprio",
    ],
    deliveryTime: "4 dias úteis",
    revisions: "2 rondas de revisões incluídas",
    highlight: false,
    ctaLabel: "Reservar — 197€",
    priceEnvVar: "STRIPE_PRICE_STANDARD",
    paymentLink: "https://buy.stripe.com/14AcN62Gca1G1qN5M59R602",
  },
  {
    id: "profissional",
    name: "Profissional",
    price: "297€",
    priceSuffix: "pagamento único",
    description:
      "O equilíbrio ideal entre conteúdo, conversão e acompanhamento.",
    deliverables: [
      "Tudo o que está incluído no Standard",
      "1 página (até 6 secções)",
      "Revisão de copy para conversão",
      "Meta Pixel e notificações do formulário por email",
    ],
    deliveryTime: "5 dias úteis",
    revisions: "2 rondas de revisões incluídas",
    highlight: true,
    ctaLabel: "Reservar — 297€",
    priceEnvVar: "STRIPE_PRICE_PROFISSIONAL",
    paymentLink: "https://buy.stripe.com/fZu6oIgx2c9Oc5r4I19R60a",
  },
  {
    id: "empresarial",
    name: "Empresarial",
    price: "3717€",
    priceSuffix: "projeto completo",
    description:
      "Para empresas que precisam de um site institucional completo, com várias páginas e acompanhamento dedicado.",
    deliverables: [
      "Até 8 páginas (Home, Sobre, Serviços, Blog, Contacto, etc.)",
      "Copywriting completo de todas as páginas",
      "SEO avançado (dados estruturados, performance)",
      "Configuração de email profissional e integrações personalizadas",
      "Gestor de projeto dedicado",
      "3 meses de suporte técnico após a entrega",
    ],
    deliveryTime: "3–4 semanas",
    revisions: "Revisões ilimitadas dentro do prazo",
    highlight: false,
    ctaLabel: "Reservar — 3717€",
    priceEnvVar: "STRIPE_PRICE_EMPRESARIAL",
  },
];

export function getPackage(id: string): ServicePackage | undefined {
  return packages.find((pkg) => pkg.id === id);
}
