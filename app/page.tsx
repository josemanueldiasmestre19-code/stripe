import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { SuccessBanner } from "@/components/SuccessBanner";

interface HomeProps {
  searchParams: { success?: string };
}

export default function Home({ searchParams }: HomeProps) {
  const success = searchParams.success === "1";

  return (
    <main>
      {success && <SuccessBanner />}
      <Hero />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <Contact />
    </main>
  );
}
