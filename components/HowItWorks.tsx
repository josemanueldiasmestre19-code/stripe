const steps = [
  {
    number: "1",
    title: "Briefing",
    timeframe: "Dia 0",
    description:
      "Preenches um formulário curto sobre o teu negócio, objetivos, conteúdos e referências visuais. Esclarecemos qualquer dúvida por email antes de começar.",
  },
  {
    number: "2",
    title: "Desenvolvimento",
    timeframe: "Dias 1–4",
    description:
      "Construímos a tua página com Next.js e Tailwind: design responsivo, rápido e otimizado para SEO e conversão. Recebes um link de pré-visualização.",
  },
  {
    number: "3",
    title: "Entrega",
    timeframe: "Dia 5",
    description:
      "Aplicamos as revisões incluídas no teu pacote e entregamos a página final, pronta para publicar — ou publicamos por ti.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section scroll-mt-20 py-16 sm:py-24">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Como funciona
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Um processo simples, em 3 passos, do briefing à entrega.
        </p>
      </div>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step.title} className="relative">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white">
                {step.number}
              </span>
              {index < steps.length - 1 && (
                <span className="hidden h-px flex-1 bg-slate-200 sm:block" aria-hidden="true" />
              )}
            </div>
            <h3 className="mt-5 text-xl font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-1 text-sm font-medium text-brand-600">{step.timeframe}</p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
