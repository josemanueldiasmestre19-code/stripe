import { siteConfig } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contacto" className="section scroll-mt-20 bg-slate-50 py-16 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Vamos falar sobre o teu projeto
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Tens dúvidas antes de reservar um pacote? Escreve-nos e
            respondemos o mais rápido possível.
          </p>
          <p className="mt-6 text-base text-slate-600">
            Preferes contactar diretamente por email?
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-2 inline-block text-lg font-semibold text-brand-600 transition-colors hover:text-brand-700"
          >
            {siteConfig.email}
          </a>
        </Reveal>

        <Reveal delay={120} className="card-shadow rounded-2xl border border-slate-200 bg-white p-8">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
