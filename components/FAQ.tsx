import { ChevronDownIcon } from "./icons";

const faqs = [
  {
    question: "Quanto tempo demora a entrega?",
    answer:
      "O prazo começa a contar a partir do momento em que recebemos o briefing completo e todos os conteúdos (textos, imagens e logótipo). Os pacotes Essencial e Profissional são entregues em 5 dias úteis; o Premium em 7 dias úteis.",
  },
  {
    question: "Quantas revisões estão incluídas?",
    answer:
      "Depende do pacote: 1 ronda (Essencial), 2 rondas (Profissional) ou 3 rondas (Premium) de revisões, focadas em ajustes de conteúdo, layout e estilo dentro do âmbito acordado no briefing. Pedidos fora do âmbito ou rondas extra são propostos à parte.",
  },
  {
    question: "Posso pedir reembolso?",
    answer:
      "Sim. Antes de iniciarmos o trabalho, o reembolso é total. Depois de o projeto arrancar, aplicam-se as condições da nossa Política de Reembolso e Cancelamento, que detalha reembolsos parciais e o que acontece se cancelares a meio.",
  },
  {
    question: "O que precisas de mim para começar?",
    answer:
      "Um briefing preenchido (objetivos, público-alvo e referências), os textos definitivos — ou indicação de que queres que os escrevamos —, imagens e logótipo em boa resolução, e acesso ao domínio/hosting se quiseres que façamos o deploy final por ti.",
  },
  {
    question: "Trabalham com qualquer tipo de negócio?",
    answer:
      "Sim, desde que o conteúdo seja lícito e nos sejam fornecidos os materiais necessários dentro do prazo combinado. Reservamo-nos o direito de recusar projetos fora do nosso âmbito de trabalho.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "O pagamento é feito de forma segura através do Stripe no momento da reserva, com os principais cartões de crédito e débito. Só depois de confirmado o pagamento é que damos início ao briefing.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="section scroll-mt-20 py-16 sm:py-24">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Perguntas frequentes
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Não encontraste o que procuravas? Manda-nos uma mensagem na secção
          de contacto abaixo.
        </p>
      </div>

      <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-medium text-slate-900">
              {faq.question}
              <ChevronDownIcon className="h-5 w-5 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
