import { siteConfig } from "@/lib/site";
import { CheckIcon } from "./icons";

const audiences = [
  "Founders e startups a validar uma ideia",
  "Freelancers e consultores que precisam de presença online",
  "Pequenos negócios sem equipa de marketing",
  "Lançamentos de produtos e campanhas com prazo curto",
];

export function Hero() {
  return (
    <section className="section grid gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
      <div>
        <p className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
          Serviço produtizado · preço fixo
        </p>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          A tua landing page profissional, pronta em{" "}
          <span className="text-brand-600">5 dias</span>.
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-slate-600">
          Preço fechado, sem orçamentos surpresa nem meses de espera. A{" "}
          {siteConfig.name} cria landing pages rápidas, responsivas e
          otimizadas para conversão — para quem precisa de validar uma ideia,
          lançar um produto ou dar uma cara profissional ao negócio.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#pacotes"
            className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            Ver pacotes
          </a>
          <a
            href="#como-funciona"
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-base font-semibold text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            Como funciona
          </a>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Entrega em 5 dias úteis · Preço fixo · Pagamento seguro via Stripe
        </p>

        <div className="mt-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Para quem é
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {audiences.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative">
        <div
          className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-brand-100 via-brand-50 to-transparent blur-2xl"
          aria-hidden="true"
        />
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 h-5 flex-1 rounded bg-slate-100" />
          </div>
          <div className="space-y-4 p-6">
            <div className="h-4 w-1/3 rounded bg-brand-100" />
            <div className="h-8 w-3/4 rounded bg-slate-900/90" />
            <div className="h-4 w-full rounded bg-slate-100" />
            <div className="h-4 w-5/6 rounded bg-slate-100" />
            <div className="flex gap-3 pt-2">
              <div className="h-9 w-28 rounded-full bg-brand-600" />
              <div className="h-9 w-28 rounded-full border border-slate-200" />
            </div>
            <div className="grid grid-cols-3 gap-3 pt-6">
              <div className="h-20 rounded-xl bg-slate-50" />
              <div className="h-20 rounded-xl bg-slate-50" />
              <div className="h-20 rounded-xl bg-slate-50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
