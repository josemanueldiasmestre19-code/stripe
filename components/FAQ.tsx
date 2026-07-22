import { ChevronDownIcon } from "./icons";
import { Reveal } from "./Reveal";

const faqs = [
  {
    question: "Quanto tempo demora a entrega?",
    answer:
      "O prazo começa a contar a partir do momento em que recebemos o briefing completo e todos os conteúdos (textos, imagens e logótipo). Varia por pacote: entre 2 e 5 dias úteis — consulta o prazo exato de cada pacote na secção Pacotes.",
  },
  {
    question: "Quantas revisões estão incluídas?",
    answer:
      "Depende do pacote escolhido, desde pacotes sem revisões incluídas até 2 rondas nos pacotes mais completos, focadas em ajustes de conteúdo, layout e estilo dentro do âmbito acordado no briefing. Consulta o número exato de rondas de cada pacote na secção Pacotes. Pedidos fora do âmbito ou rondas extra são propostos à parte.",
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
      <Reveal className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Perguntas frequentes
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Não encontraste o que procuravas? Manda-nos uma mensagem na secção
          de contacto abaixo.
        </p>
      </Reveal>

      <Reveal delay={100} className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-2 -mx-2 text-base font-medium text-slate-900 transition-colors hover:bg-slate-50">
              {faq.question}
              <ChevronDownIcon className="h-5 w-5 flex-shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
            </summary>
            <p className="mt-3 px-2 text-base leading-relaxed text-slate-600">{faq.answer}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
