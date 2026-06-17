import { NextRequest, NextResponse } from "next/server";
import { stripe, isStripeConfigured } from "@/lib/stripe";
import { getPackage } from "@/lib/packages";
import { siteConfig } from "@/lib/site";

export async function POST(request: NextRequest) {
  if (!isStripeConfigured) {
    return NextResponse.json(
      { error: "Os pagamentos ainda não estão configurados. Contacta-nos por email." },
      { status: 500 },
    );
  }

  let body: { packageId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
  }

  const pkg = getPackage(body.packageId ?? "");
  if (!pkg) {
    return NextResponse.json({ error: "Pacote inválido." }, { status: 400 });
  }

  const priceId = process.env[pkg.priceEnvVar];
  if (!priceId) {
    return NextResponse.json(
      { error: `Os pagamentos para o pacote "${pkg.name}" ainda não estão configurados.` },
      { status: 500 },
    );
  }

  const origin = request.headers.get("origin") ?? siteConfig.url;
  const statementDescriptor = process.env.STRIPE_STATEMENT_DESCRIPTOR;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/?success=1#contacto`,
      cancel_url: `${origin}/#pacotes`,
      locale: "pt",
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      custom_text: {
        submit: {
          message: `Ao confirmar, aceitas os nossos [Termos de Serviço](${origin}/termos), a [Política de Privacidade](${origin}/privacidade) e a [Política de Reembolso](${origin}/reembolsos).`,
        },
      },
      ...(statementDescriptor
        ? { payment_intent_data: { statement_descriptor: statementDescriptor } }
        : {}),
      metadata: {
        packageId: pkg.id,
        packageName: pkg.name,
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: "Não foi possível criar a sessão de checkout." }, { status: 500 });
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Erro ao criar sessão Stripe:", error);
    return NextResponse.json(
      { error: "Não foi possível iniciar o checkout. Tenta novamente mais tarde." },
      { status: 500 },
    );
  }
}
