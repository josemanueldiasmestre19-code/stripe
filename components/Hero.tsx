import { siteConfig } from "@/lib/site";
import { CheckIcon } from "./icons";
import { Reveal } from "./Reveal";

const audiences = [
  "Founders e startups a validar uma ideia",
  "Freelancers e consultores que precisam de presença online",
  "Pequenos negócios sem equipa de marketing",
  "Lançamentos de produtos e campanhas com prazo curto",
];

const trustItems = [
  { icon: "🔒", label: "Pagamento seguro via Stripe" },
  { icon: "⚡", label: "Entrega em 5 dias úteis" },
  { icon: "💶", label: "Preço fixo, sem surpresas" },
  { icon: "✏️", label: "Revisões incluídas" },
];

export function Hero() {
  return (
    <section className="section relative grid gap-12 overflow-hidden py-14 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[32rem] w-[64rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-50 to-transparent opacity-70 blur-3xl"
        aria-hidden="true"
      />

      <Reveal>
        <p className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-500" />
          </span>
          Serviço produtizado · preço fixo
        </p>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
          A tua landing page profissional,{" "}
          <span className="bg-gradient-to-r from-brand-600 to-brand-500 bg-clip-text text-transparent">
            pronta em 5 dias
          </span>
          .
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          Preço fechado, sem orçamentos surpresa nem meses de espera. A{" "}
          <strong className="font-semibold text-slate-800">{siteConfig.name}</strong> cria landing pages rápidas, responsivas e
          otimizadas para conversão — para quem precisa de validar uma ideia,
          lançar um produto ou dar uma cara profissional ao negócio.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#pacotes"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-500/30 active:translate-y-0"
          >
            Ver pacotes e preços
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L11.29 6.15a.75.75 0 111.02-1.1l4.5 4.25a.75.75 0 010 1.1l-4.5 4.25a.75.75 0 11-1.02-1.1l3.098-2.9H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </a>
          <a
            href="#como-funciona"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-7 py-3.5 text-base font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-400 hover:bg-slate-50 hover:shadow-md active:translate-y-0"
          >
            Como funciona
          </a>
        </div>

        {/* Trust bar */}
        <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {trustItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Para quem é
          </p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {audiences.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* Browser mockup */}
      <Reveal delay={150} className="relative">
        <div
          className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-brand-100 via-brand-50 to-slate-50 blur-2xl"
          aria-hidden="true"
        />
        <div className="glow-ring overflow-hidden rounded-2xl border border-slate-200 bg-white ring-1 ring-black/5 transition-transform duration-500 hover:-translate-y-1">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
            <div className="ml-3 flex flex-1 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-xs text-slate-400 shadow-sm ring-1 ring-slate-200">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              launchforge.space
            </div>
          </div>

          {/* Mocked page content */}
          <div className="space-y-5 p-6">
            {/* Nav bar mockup */}
            <div className="flex items-center justify-between">
              <div className="h-3 w-24 rounded-full bg-brand-700" />
              <div className="flex gap-3">
                <div className="h-2.5 w-12 rounded-full bg-slate-200" />
                <div className="h-2.5 w-12 rounded-full bg-slate-200" />
                <div className="h-6 w-20 rounded-full bg-brand-600" />
              </div>
            </div>

            {/* Hero section mockup */}
            <div className="space-y-3 pt-2">
              <div className="h-2.5 w-32 rounded-full bg-brand-100" />
              <div className="h-6 w-3/4 rounded-lg bg-slate-900/85" />
              <div className="h-5 w-5/6 rounded-lg bg-slate-900/70" />
              <div className="h-4 w-full rounded-full bg-slate-100" />
              <div className="h-4 w-4/5 rounded-full bg-slate-100" />
              <div className="flex gap-2.5 pt-1">
                <div className="h-9 w-36 rounded-full bg-brand-600 shadow-md" />
                <div className="h-9 w-28 rounded-full border border-slate-200" />
              </div>
            </div>

            {/* Cards row mockup */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`space-y-2 rounded-xl p-3 ${i === 1 ? "bg-brand-50 ring-1 ring-brand-200" : "bg-slate-50"}`}>
                  <div className="h-2.5 w-3/4 rounded-full bg-slate-300" />
                  <div className="h-6 w-full rounded-lg bg-slate-200" />
                  <div className="h-2 w-full rounded-full bg-slate-200" />
                  <div className="h-2 w-4/5 rounded-full bg-slate-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
