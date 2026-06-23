import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

const legalLinks = [
  { href: "/termos", label: "Termos de Serviço" },
  { href: "/privacidade", label: "Política de Privacidade" },
  { href: "/reembolsos", label: "Política de Reembolso e Cancelamento" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="section py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo href="/" iconSize="h-8 w-8" textSize="text-base" />
            <p className="mt-3 max-w-xs text-sm text-slate-500">{siteConfig.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Navegação</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="/#como-funciona" className="hover:text-slate-900">Como funciona</a>
              </li>
              <li>
                <a href="/#pacotes" className="hover:text-slate-900">Pacotes</a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-slate-900">FAQ</a>
              </li>
              <li>
                <a href="/#contacto" className="hover:text-slate-900">Contacto</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-900">Legal</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-slate-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-1 border-t border-slate-200 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p>{siteConfig.legalName}</p>
            <p className="mt-1">
              Contacto:{" "}
              <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-slate-700">
                {siteConfig.email}
              </a>
            </p>
          </div>
          <p className="mt-4 sm:mt-0">
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
