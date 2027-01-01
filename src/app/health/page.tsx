import { FAQSection } from "@/components/sections";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { uhcPackages } from "@/data/uhc-packages";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Prices | NWRFHP",
  description:
    "What Universal Health Coverage pays for in the North West Region, and what you pay for maternity care, dialysis, child consultations, HIV and TB treatment.",
};

export default function HealthPage() {
  return (
    <>
      <PageHeader
        title="Services and prices"
        description="Universal Health Coverage is a Government of Cameroon programme that helps residents get quality care without financial hardship. In the North West Region it covers five services, subsidised by the state budget."
        image={{
          src: "/images/UHC4.jpg",
          alt: "Four staff members at a Universal Health Coverage information table",
        }}
      >
        <Button asChild size="lg">
          <a href="#packages">See the five services</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href="#questions">Common questions</a>
        </Button>
      </PageHeader>

      <section id="packages" className="scroll-mt-20 bg-white py-12 lg:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            What each service covers
          </h2>
          <p className="mt-3 max-w-[60ch] text-lg text-neutral-700">
            Available at enrolled government health facilities.
          </p>
          <div className="mt-8 border-t border-neutral-300">
            {uhcPackages.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-4 border-b border-neutral-300 py-8 lg:grid-cols-[1fr_1.3fr_1.1fr] lg:gap-12"
              >
                <div>
                  <h3 className="text-xl font-bold text-neutral-950">{item.service}</h3>
                  <p className="mt-2 font-display text-3xl font-bold text-primary-500">
                    {item.price}
                  </p>
                  <p className="mt-1 text-neutral-600">{item.priceNote}</p>
                </div>
                <div>
                  <p className="max-w-[60ch] leading-relaxed text-neutral-700">
                    {item.description}
                  </p>
                  <Link
                    href={item.href}
                    className="mt-2 inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
                  >
                    More about this service
                  </Link>
                </div>
                <ul className="grid gap-2 self-start">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-neutral-800">
                      <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-800" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <ContactBand
        title="Not sure what you are covered for?"
        description="Call or message us and we will point you to the right health facility."
      />
    </>
  );
}
