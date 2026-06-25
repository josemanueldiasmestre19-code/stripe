export const siteConfig = {
  name: "LaunchForge",
  tagline: "Landing pages profissionais a preço fixo, prontas em 5 dias.",
  description:
    "A LaunchForge cria landing pages e sites profissionais com preço fixo e prazo de entrega garantido. Sem orçamentos surpresa, sem meses de espera.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://launchforge.pt",
  email: "launchforgehelps@gmail.com",
  // ⚠️ Adicionar NIF/NIPC real antes de submeter para aprovação da Stripe
  legalName: "LaunchForge",
  legalAddress: "Portugal",
} as const;
