export type PackageId =
  | "cartao-digital"
  | "brevemente"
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
  /** Nome da variável de ambiente que contém o Price ID do Stripe para este pacote. */
  priceEnvVar: string;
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
