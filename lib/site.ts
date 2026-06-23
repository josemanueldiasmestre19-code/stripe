export const siteConfig = {
  name: "LaunchForge",
  tagline: "Landing pages profissionais a preço fixo, prontas em 5 dias.",
  description:
    "A LaunchForge cria landing pages e sites profissionais com preço fixo e prazo de entrega garantido. Sem orçamentos surpresa, sem meses de espera.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "launchforgehelps@gmail.com",
  // ⚠️ Substituir pela denominação legal real do negócio (firma/nome do titular + NIF/NIPC)
  // antes de publicar — é a informação que aparece no rodapé e que o Stripe valida.
  legalName: "[Nome legal da empresa ou do titular] · NIF/NIPC [000000000]",
  legalAddress: "[Endereço fiscal completo]",
} as const;
