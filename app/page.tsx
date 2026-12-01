import { TopBar, Hero } from "@/components/Hero";
import { Problem, Package, Pricing, Steps, Portfolio, WhyUs, Testimonials, Faq, FinalCta } from "@/components/Sections";
import { LeadForm } from "@/components/LeadForm";
import { Footer, StickyMobileCta } from "@/components/Footer";
import { config } from "@/lib/config";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Salon Website Development",
    provider: { "@type": "Organization", name: config.brand, email: config.email },
    audience: "Beauty parlors and ladies' salons",
    offers: { "@type": "Offer", price: config.price.replace(/[^0-9.]/g, ""), description: "Complete salon website, one flat price" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TopBar />
      <main>
        <Hero /><Problem /><Package /><Pricing /><Steps /><Portfolio /><WhyUs /><Testimonials /><Faq /><LeadForm /><FinalCta />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
