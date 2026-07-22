import { packages } from "@/lib/packages";
import { CheckIcon } from "./icons";
import { CheckoutButton } from "./CheckoutButton";
import { Reveal } from "./Reveal";

export function Pricing() {
  return (
    <section id="pacotes" className="section scroll-mt-20 bg-slate-50 py-16 sm:py-24">
      <Reveal className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Pacotes e preços
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Preço fixo, sem surpresas. Escolhe o pacote que melhor se adapta ao
          teu projeto.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((pkg, index) => (
          <Reveal key={pkg.id} delay={Math.min(index, 4) * 80} className="h-full">
            <div
              className={`flex h-full flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 ${
                pkg.highlight
                  ? "card-shadow-hover border-brand-600 ring-1 ring-brand-600 lg:scale-[1.03]"
                  : "card-shadow border-slate-200 hover:card-shadow-hover"
              }`}
            >
              {pkg.highlight && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Mais popular
                </span>
              )}

              <h3 className="text-lg font-semibold text-slate-900">{pkg.name}</h3>
              <p className="mt-2 text-sm text-slate-600">{pkg.description}</p>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-bold tracking-tight tabular-nums text-slate-900">{pkg.price}</span>
                <span className="text-xs text-slate-500">{pkg.priceSuffix}</span>
              </div>

              <ul className="mt-5 space-y-2.5">
                {pkg.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <dl className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Prazo de entrega</dt>
                  <dd className="font-medium text-slate-900">{pkg.deliveryTime}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Revisões</dt>
                  <dd className="font-medium text-slate-900">{pkg.revisions}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <CheckoutButton
                  packageId={pkg.id}
                  label={pkg.ctaLabel}
                  highlight={pkg.highlight}
                  paymentLink={pkg.paymentLink}
                />
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-10 text-sm text-slate-500">
        Preços sem IVA. Precisas de algo diferente do que vês aqui?{" "}
        <a href="#contacto" className="font-medium text-brand-600 hover:text-brand-700">
          Fala connosco
        </a>
        .
      </p>
    </section>
  );
}
