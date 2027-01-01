import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { ProgramList } from "@/components/shared/program-list";
import { StatStrip } from "@/components/shared/stat-strip";
import { getAllPrograms, getProgramWithSection } from "@/data/sections";
import { uhcPackages } from "@/data/uhc-packages";
import { toStaticParams } from "@/lib/static-params";
import { Check } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProgramPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return toStaticParams(getAllPrograms());
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const result = getProgramWithSection((await params).slug);
  if (!result) return {};
  return {
    title: `${result.program.title} | NWRFHP`,
    description: result.program.description,
  };
}

export default async function ProgramPage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const result = getProgramWithSection(slug);
  if (!result) notFound();

  const { program, section } = result;
  const prices = uhcPackages.filter((item) => item.href === `/programs/${slug}`);
  const related = section.programs.filter((item) => item.slug !== slug).slice(0, 3);
  const details = [
    { title: "What we aim for", items: program.objectives },
    { title: "Who it is for", items: program.beneficiaries },
    { title: "What we do", items: program.activities },
  ];

  return (
    <>
      <PageHeader
        title={program.title}
        description={program.description}
        image={{ src: program.image, alt: "" }}
        parent={{ label: section.title, href: `/sections/${section.slug}` }}
      />

      {prices.length > 0 && (
        <section aria-labelledby="price-heading" className="bg-primary-50/60">
          <div className="container py-8 lg:py-10">
            <h2 id="price-heading" className="text-2xl font-bold text-neutral-950">
              What you pay
            </h2>
            <ul className="mt-4 border-t border-neutral-300">
              {prices.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-neutral-300 py-4"
                >
                  <span>
                    <span className="block text-lg font-semibold text-neutral-950">
                      {item.service}
                    </span>
                    <span className="text-neutral-700">{item.priceNote}</span>
                  </span>
                  <span className="whitespace-nowrap font-display text-2xl font-bold text-primary-500">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-white py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">About the program</h2>
            <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-neutral-700">
              {program.fullDescription}
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-neutral-950">At a glance</h2>
            <ul className="mt-4 grid gap-3">
              {program.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-neutral-800">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-800" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="container mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {details.map((detail) => (
            <div key={detail.title} className="border-t-2 border-primary-500 pt-4">
              <h2 className="text-xl font-bold text-neutral-950">{detail.title}</h2>
              <ul className="mt-2 divide-y divide-neutral-200">
                {detail.items.map((item) => (
                  <li key={item} className="py-3 leading-relaxed text-neutral-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <StatStrip label={`${program.shortTitle} in numbers`} stats={program.stats} />

      {related.length > 0 && (
        <section className="bg-white py-12 lg:py-20">
          <div className="container">
            <h2 className="mb-8 text-3xl font-bold tracking-tight text-neutral-950">
              More in {section.shortTitle}
            </h2>
            <ProgramList programs={related} />
          </div>
        </section>
      )}

      <ContactBand
        title="Questions about this program?"
        description="Call or message us to find out how it works near you."
      />
    </>
  );
}
