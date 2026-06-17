import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Política de Privacidade da ${siteConfig.name}: que dados recolhemos, para que servem e como exercer os teus direitos.`,
};

export default function PrivacidadePage() {
  return (
    <LegalLayout title="Política de Privacidade" updatedAt="15 de junho de 2026">
      <p>
        Esta Política de Privacidade explica que dados pessoais a{" "}
        {siteConfig.name} ({siteConfig.legalName}) recolhe através deste
        website, para que finalidades os utiliza e quais são os teus
        direitos. Estamos empenhados em proteger a tua privacidade e em
        cumprir o Regulamento Geral sobre a Proteção de Dados (RGPD).
      </p>

      <h2>1. Quem é o responsável pelo tratamento</h2>
      <p>
        O responsável pelo tratamento dos dados recolhidos através deste
        website é a {siteConfig.name} ({siteConfig.legalName}), com sede em{" "}
        {siteConfig.legalAddress}. Para qualquer questão sobre esta política
        ou sobre os teus dados, contacta-nos através de{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>2. Que dados recolhemos</h2>
      <ul>
        <li>
          <strong>Dados de contacto</strong>: nome, endereço de email e o
          conteúdo da mensagem, quando preenches o formulário de contacto.
        </li>
        <li>
          <strong>Dados de briefing</strong>: informações sobre o teu
          negócio, objetivos, conteúdos e materiais que nos forneces após a
          reserva de um pacote, necessários para a execução do serviço.
        </li>
        <li>
          <strong>Dados de pagamento</strong>: os pagamentos são processados
          diretamente pelo Stripe. Não armazenamos números de cartão de
          crédito ou outros dados sensíveis de pagamento nos nossos
          servidores — apenas recebemos confirmação da transação e
          informação associada (por exemplo, o pacote adquirido).
        </li>
        <li>
          <strong>Dados técnicos</strong>: dados básicos de acesso ao
          website (por exemplo, registos de pedidos ao servidor), recolhidos
          automaticamente pela infraestrutura de alojamento para garantir o
          funcionamento e a segurança do site.
        </li>
      </ul>

      <h2>3. Para que utilizamos os teus dados</h2>
      <ul>
        <li>Responder a pedidos enviados através do formulário de contacto;</li>
        <li>Processar a compra de um pacote e prestar o serviço contratado;</li>
        <li>
          Comunicar contigo sobre o estado do projeto (briefing, revisões,
          entrega);
        </li>
        <li>Cumprir obrigações legais e fiscais.</li>
      </ul>

      <h2>4. Base legal</h2>
      <p>
        Tratamos os teus dados com base na execução de um contrato (quando
        contratas um dos nossos pacotes), no teu consentimento (quando
        preenches o formulário de contacto) e no nosso interesse legítimo em
        garantir o funcionamento e a segurança do website, bem como no
        cumprimento de obrigações legais (por exemplo, fiscais).
      </p>

      <h2>5. Com quem partilhamos os dados</h2>
      <p>
        Não vendemos os teus dados pessoais. Partilhamos dados apenas com
        prestadores de serviços que nos ajudam a operar o negócio, nomeadamente:
      </p>
      <ul>
        <li>
          <strong>Stripe</strong>, para processamento seguro de pagamentos;
        </li>
        <li>
          <strong>Resend</strong> (ou serviço de email equivalente), para
          envio e receção de mensagens do formulário de contacto;
        </li>
        <li>
          <strong>Vercel</strong>, para alojamento do website.
        </li>
      </ul>
      <p>
        Estes prestadores têm acesso aos dados estritamente necessários para
        prestar os respetivos serviços e estão sujeitos às suas próprias
        políticas de privacidade.
      </p>

      <h2>6. Durante quanto tempo guardamos os dados</h2>
      <p>
        Guardamos os dados associados a um projeto durante a execução do
        mesmo e, após a conclusão, durante o período necessário para cumprir
        obrigações legais e fiscais (nomeadamente contabilísticas). Mensagens
        de contacto que não resultem numa contratação são conservadas apenas
        durante o tempo necessário para dar resposta ao pedido.
      </p>

      <h2>7. Os teus direitos</h2>
      <p>Nos termos do RGPD, tens o direito de:</p>
      <ul>
        <li>Aceder aos dados pessoais que temos sobre ti;</li>
        <li>Solicitar a rectificação de dados incorretos ou incompletos;</li>
        <li>Solicitar a eliminação dos teus dados, quando aplicável;</li>
        <li>Solicitar a limitação ou opor-te ao tratamento dos teus dados;</li>
        <li>Solicitar a portabilidade dos teus dados;</li>
        <li>
          Apresentar reclamação junto da autoridade de controlo competente
          (em Portugal, a Comissão Nacional de Proteção de Dados — CNPD).
        </li>
      </ul>
      <p>
        Para exercer qualquer um destes direitos, contacta-nos através de{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Este website utiliza apenas cookies estritamente necessários ao seu
        funcionamento. Caso, no âmbito de um projeto contratado, sejam
        integradas ferramentas de análise (como Google Analytics) ou pixels
        de publicidade (como o Meta Pixel) no site do cliente, essa
        configuração e o respetivo aviso de cookies são da responsabilidade
        do projeto em questão e tratados em separado.
      </p>

      <h2>9. Segurança</h2>
      <p>
        Adotamos medidas técnicas e organizativas adequadas para proteger os
        teus dados pessoais contra acesso não autorizado, perda ou alteração,
        nomeadamente através de ligações seguras (HTTPS) e de prestadores de
        serviço com elevados padrões de segurança.
      </p>

      <h2>10. Transferências internacionais</h2>
      <p>
        Alguns dos prestadores de serviços indicados nesta política (como
        Stripe, Resend e Vercel) podem processar dados em servidores
        localizados fora do Espaço Económico Europeu. Nestes casos,
        garantimos que existem salvaguardas adequadas, nomeadamente
        cláusulas contratuais-tipo aprovadas pela Comissão Europeia.
      </p>

      <h2>11. Alterações a esta política</h2>
      <p>
        Podemos atualizar esta Política de Privacidade periodicamente. A
        versão em vigor é sempre a publicada nesta página, com a respetiva
        data de atualização.
      </p>

      <h2>12. Contacto</h2>
      <p>
        Para qualquer questão relacionada com esta Política de Privacidade ou
        com o tratamento dos teus dados pessoais, contacta-nos através de{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalLayout>
  );
}
