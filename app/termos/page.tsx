import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Termos de Serviço",
  description: `Termos de Serviço da ${siteConfig.name}: âmbito do serviço, prazos, preços e responsabilidades.`,
};

export default function TermosPage() {
  return (
    <LegalLayout title="Termos de Serviço" updatedAt="15 de junho de 2026">
      <p>
        Estes Termos de Serviço (&quot;Termos&quot;) regulam a utilização do
        website e a contratação dos serviços disponibilizados pela{" "}
        {siteConfig.name} ({siteConfig.legalName}, doravante &quot;
        {siteConfig.name}&quot;, &quot;nós&quot; ou &quot;a {siteConfig.name}&quot;). Ao
        reservar um dos nossos pacotes, confirmas que leste e aceitas estes
        Termos.
      </p>

      <h2>1. O serviço</h2>
      <p>
        A {siteConfig.name} presta um serviço produtizado de criação de
        landing pages e sites profissionais, vendido em pacotes de preço
        fixo, descritos em detalhe na
        página inicial, na secção{" "}
        <Link href="/#pacotes">Pacotes</Link>. Cada pacote especifica os
        entregáveis incluídos, o prazo de entrega e o número de rondas de
        revisão.
      </p>
      <p>
        O âmbito do trabalho é o descrito no pacote escolhido no momento da
        compra, complementado pela informação fornecida no formulário de
        briefing. Pedidos que ultrapassem este âmbito (por exemplo, novas
        páginas, funcionalidades extra ou integrações não previstas) são
        tratados como trabalho adicional e orçamentados separadamente.
      </p>

      <h2>2. Processo e prazos</h2>
      <p>O processo de trabalho segue três fases:</p>
      <ol>
        <li>
          <strong>Briefing</strong> — após a confirmação do pagamento,
          enviamos um formulário de briefing para recolher objetivos,
          conteúdos, referências visuais e demais informação necessária.
        </li>
        <li>
          <strong>Desenvolvimento</strong> — desenhamos e desenvolvemos a
          página, partilhando um link de pré-visualização antes da entrega
          final.
        </li>
        <li>
          <strong>Entrega</strong> — aplicamos as revisões incluídas no
          pacote e entregamos a versão final, pronta a publicar.
        </li>
      </ol>
      <p>
        O prazo de entrega indicado em cada pacote (entre 2 dias úteis e 3–4
        semanas, consoante o pacote escolhido) começa
        a contar a partir do momento em que recebemos o formulário de
        briefing <strong>e</strong> todos os conteúdos necessários (textos,
        imagens, logótipo e demais materiais). Caso estes elementos sejam
        entregues de forma incompleta ou com atraso, o prazo é ajustado em
        conformidade.
      </p>

      <h2>3. Preços e pagamento</h2>
      <p>
        Os preços apresentados no website são fixos por pacote e não incluem
        IVA ou outros impostos aplicáveis, que serão acrescentados sempre que
        a lei o exija. O pagamento é processado de forma segura através do
        Stripe, no momento da reserva, e o trabalho só tem início após a
        confirmação do pagamento.
      </p>

      <h2>4. Revisões e alterações</h2>
      <p>
        Cada pacote inclui um número fixo de rondas de revisão (indicado na
        secção Pacotes, podendo ir de nenhuma ronda até revisões ilimitadas
        conforme o pacote escolhido), a utilizar durante a fase de
        desenvolvimento. Uma &quot;ronda de revisão&quot; corresponde a um
        conjunto de pedidos de ajuste a conteúdos, layout ou estilo, dentro
        do âmbito definido no briefing inicial.
      </p>
      <p>
        Rondas de revisão adicionais, ou alterações que impliquem mudanças
        significativas ao âmbito acordado (por exemplo, redesenho completo,
        novas secções ou páginas), são propostas e cotadas separadamente
        antes de serem iniciadas.
      </p>

      <h2>5. Responsabilidades do cliente</h2>
      <p>Para cumprirmos os prazos acordados, é necessário que o cliente:</p>
      <ul>
        <li>
          Preencha o formulário de briefing de forma completa e dentro do
          prazo combinado;
        </li>
        <li>
          Forneça textos, imagens, logótipos e demais materiais necessários,
          garantindo que detém os direitos de utilização sobre os mesmos;
        </li>
        <li>
          Responda a pedidos de aprovação e a comunicações relacionadas com o
          projeto em tempo útil;
        </li>
        <li>
          Disponibilize, se aplicável, acesso ao domínio e/ou alojamento para
          efeitos de publicação.
        </li>
      </ul>
      <p>
        A {siteConfig.name} não se responsabiliza pelo conteúdo fornecido
        pelo cliente, nem por eventuais violações de direitos de terceiros
        decorrentes da utilização desse conteúdo.
      </p>

      <h2>6. Propriedade intelectual</h2>
      <p>
        Após a confirmação do pagamento integral, o cliente recebe uma
        licença de utilização sobre o design e o código desenvolvidos
        especificamente para o seu projeto, para os fins previstos no
        pacote contratado. A {siteConfig.name} reserva-se o direito de
        utilizar o projeto concluído (capturas de ecrã, descrição geral) no
        seu portefólio, salvo indicação em contrário do cliente por escrito.
      </p>
      <p>
        Bibliotecas, frameworks e outros componentes de terceiros utilizados
        no projeto mantêm-se sujeitos às respetivas licenças de
        código aberto.
      </p>

      <h2>7. Alojamento e domínio</h2>
      <p>
        Salvo indicação em contrário no pacote contratado, o registo de
        domínio e os custos de alojamento não estão incluídos no preço.
        Sempre que aplicável, ajudamos na configuração do domínio e do
        deploy (por exemplo, na Vercel) durante a fase de entrega.
      </p>

      <h2>8. Limitação de responsabilidade</h2>
      <p>
        A {siteConfig.name} compromete-se a prestar o serviço com zelo
        profissional, mas não garante resultados específicos de negócio
        (como volume de vendas, tráfego ou conversões), uma vez que estes
        dependem de fatores fora do nosso controlo. Na medida permitida por
        lei, a nossa responsabilidade está limitada ao valor pago pelo
        pacote contratado, e não somos responsáveis por danos indiretos,
        lucros cessantes ou perda de dados.
      </p>

      <h2>9. Cancelamento e reembolsos</h2>
      <p>
        As condições de cancelamento e reembolso estão descritas em
        detalhe na nossa{" "}
        <Link href="/reembolsos">Política de Reembolso e Cancelamento</Link>,
        que faz parte integrante destes Termos.
      </p>

      <h2>10. Alterações aos Termos</h2>
      <p>
        Podemos atualizar estes Termos periodicamente para refletir
        alterações ao serviço ou por motivos legais. A versão em vigor é
        sempre a publicada nesta página, com a respetiva data de
        atualização. Alterações não afetam projetos já confirmados antes da
        data da alteração.
      </p>

      <h2>11. Lei aplicável e contacto</h2>
      <p>
        Estes Termos são regidos pela lei portuguesa. Para qualquer questão
        relacionada com estes Termos ou com o serviço, contacta-nos através
        de{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalLayout>
  );
}
