import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Reembolso e Cancelamento",
  description: `Política de Reembolso e Cancelamento da ${siteConfig.name}: condições de reembolso, revisões incluídas e o que acontece em caso de cancelamento.`,
};

export default function ReembolsosPage() {
  return (
    <LegalLayout title="Política de Reembolso e Cancelamento" updatedAt="15 de junho de 2026">
      <p>
        Esta política explica de forma clara em que condições tens direito a
        reembolso, total ou parcial, caso decidas cancelar um projeto
        contratado à {siteConfig.name}, e o que acontece se o cancelamento
        ocorrer a meio do trabalho. Esta política aplica-se a todos os
        pacotes apresentados na página{" "}
        <Link href="/#pacotes">Pacotes</Link>.
      </p>

      <h2>1. Antes do início do briefing — reembolso de 100%</h2>
      <p>
        Se cancelares antes de submeteres o formulário de briefing (ou seja,
        antes de darmos início a qualquer trabalho), tens direito a um
        <strong> reembolso total (100%)</strong> do valor pago. Basta
        contactares-nos por email a solicitar o cancelamento.
      </p>

      <h2>2. Durante a fase de briefing — reembolso de 75%</h2>
      <p>
        Se cancelares depois de submetido o briefing, mas antes de termos
        apresentado uma primeira versão/protótipo da página, é{" "}
        <strong>reembolsado 75% do valor pago</strong>. Os restantes 25%
        cobrem o tempo de planeamento, organização de conteúdos e reserva de
        agenda já realizados.
      </p>

      <h2>3. Durante o desenvolvimento — reembolso de 30%</h2>
      <p>
        Se cancelares depois de te ter sido apresentada uma primeira
        versão/protótipo da página, mas antes da entrega final, é{" "}
        <strong>reembolsado 30% do valor pago</strong>, refletindo o trabalho
        de design e desenvolvimento já realizado até esse momento.
      </p>

      <h2>4. Após a entrega final — sem reembolso</h2>
      <p>
        Uma vez entregue a versão final do projeto (ficheiros e/ou link de
        publicação), o serviço considera-se prestado e{" "}
        <strong>não há lugar a reembolso</strong>. Continuas, no entanto, a
        ter direito às rondas de revisão incluídas no teu pacote, dentro do
        âmbito definido no briefing.
      </p>

      <h2>5. Revisões incluídas e revisões adicionais</h2>
      <p>Cada pacote inclui um número fixo de rondas de revisão:</p>
      <ul>
        <li>
          <strong>Essencial</strong> — 1 ronda de revisões;
        </li>
        <li>
          <strong>Profissional</strong> — 2 rondas de revisões;
        </li>
        <li>
          <strong>Premium</strong> — 3 rondas de revisões.
        </li>
      </ul>
      <p>
        Uma ronda de revisão consiste num conjunto de pedidos de ajuste a
        conteúdos, layout ou estilo, dentro do âmbito acordado no briefing
        (por exemplo: trocar textos ou imagens, ajustar cores, espaçamentos
        ou a ordem de secções). Pedidos que constituam um novo âmbito de
        trabalho — como adicionar páginas ou secções não previstas, alterar
        significativamente a estrutura da página, ou redesenhar do zero — não
        são considerados revisões e são tratados como trabalho adicional,
        orçamentado e aceite separadamente antes de serem iniciados. Rondas de
        revisão não utilizadas não são reembolsáveis nem acumuláveis para
        projetos futuros.
      </p>

      <h2>6. Atrasos na entrega de conteúdos por parte do cliente</h2>
      <p>
        Os prazos indicados em cada pacote pressupõem a receção do briefing
        completo e de todos os conteúdos necessários (textos, imagens,
        logótipo, etc.) logo após a confirmação do pagamento. Se não
        recebermos esses elementos no prazo de <strong>30 dias</strong> após
        a compra, o projeto poderá ser cancelado por nossa iniciativa, sendo
        aplicada a percentagem de reembolso correspondente à fase em que o
        projeto se encontra (ver pontos 1 a 3), salvo acordo em contrário
        sobre um novo prazo.
      </p>

      <h2>7. Cancelamento por parte da LaunchForge</h2>
      <p>
        No caso (raro) de não conseguirmos cumprir o prazo de entrega
        acordado por razões da nossa responsabilidade, ou de decidirmos não
        avançar com um projeto após a compra, o cliente tem direito a um{" "}
        <strong>reembolso total (100%)</strong> do valor pago, ou, caso
        prefira, a um desconto a aplicar num novo prazo de entrega proposto
        por nós.
      </p>

      <h2>8. Como pedir um reembolso ou cancelamento</h2>
      <p>
        Para solicitar um reembolso ou cancelamento, envia um email para{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
        indicando o nome usado na compra e o motivo do pedido. Respondemos a
        todos os pedidos no prazo de <strong>2 dias úteis</strong>.
      </p>

      <h2>9. Prazo de processamento</h2>
      <p>
        Os reembolsos aprovados são processados através do Stripe, utilizando
        o mesmo método de pagamento usado na compra original, no prazo de até{" "}
        <strong>10 dias úteis</strong> após a aprovação do pedido. O tempo
        que demora a aparecer no extrato depende também do banco ou emissor
        do cartão.
      </p>

      <h2>10. Dúvidas</h2>
      <p>
        Se tiveres dúvidas sobre esta política antes de comprares um pacote,
        contacta-nos através de{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> — temos
        todo o gosto em esclarecer qualquer ponto antes de avançares.
      </p>
    </LegalLayout>
  );
}
