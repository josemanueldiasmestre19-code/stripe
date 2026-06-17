export type PackageId = "essencial" | "profissional" | "premium";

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
    id: "essencial",
    name: "Essencial",
    price: "350€",
    priceSuffix: "pagamento único",
    description:
      "Para quem precisa de uma presença online simples e profissional, rápido.",
    deliverables: [
      "1 landing page (até 4 secções)",
      "Design responsivo (mobile, tablet, desktop)",
      "Formulário de contacto funcional",
      "Otimização SEO básica (metadados, sitemap)",
      "Deploy incluído (Vercel ou domínio fornecido)",
    ],
    deliveryTime: "5 dias úteis",
    revisions: "1 ronda de revisões incluída",
    highlight: false,
    ctaLabel: "Reservar — 350€",
    priceEnvVar: "STRIPE_PRICE_ESSENCIAL",
  },
  {
    id: "profissional",
    name: "Profissional",
    price: "590€",
    priceSuffix: "pagamento único",
    description:
      "O equilíbrio ideal entre conteúdo, conversão e acompanhamento.",
    deliverables: [
      "Tudo o que está incluído no Essencial",
      "1 landing page (até 6 secções)",
      "Revisão de copy para conversão",
      "Integração com Google Analytics / Meta Pixel",
      "Notificações do formulário por email",
      "Configuração do domínio próprio",
    ],
    deliveryTime: "5 dias úteis",
    revisions: "2 rondas de revisões incluídas",
    highlight: true,
    ctaLabel: "Reservar — 590€",
    priceEnvVar: "STRIPE_PRICE_PROFISSIONAL",
  },
  {
    id: "premium",
    name: "Premium",
    price: "990€",
    priceSuffix: "pagamento único",
    description:
      "Para quem quer lançar várias páginas com copy e SEO ao detalhe.",
    deliverables: [
      "Tudo o que está incluído no Profissional",
      "Até 3 páginas (ex.: Home, Sobre, Serviços/Contacto)",
      "Copywriting completo de todas as páginas",
      "SEO avançado (dados estruturados, performance)",
      "Configuração de email profissional",
      "30 dias de suporte técnico após a entrega",
    ],
    deliveryTime: "7 dias úteis",
    revisions: "3 rondas de revisões incluídas",
    highlight: false,
    ctaLabel: "Reservar — 990€",
    priceEnvVar: "STRIPE_PRICE_PREMIUM",
  },
];

export function getPackage(id: string): ServicePackage | undefined {
  return packages.find((pkg) => pkg.id === id);
}
