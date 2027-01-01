import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { ProgramList } from "@/components/shared/program-list";
import { getSection, sections } from "@/data/sections";
import { toStaticParams } from "@/lib/static-params";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

interface SectionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return toStaticParams(sections);
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const section = getSection((await params).slug);
  if (!section) return {};
  return { title: `${section.title} | NWRFHP`, description: section.description };
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { slug } = await params;
  const section = getSection(slug);
  if (!section) notFound();

  const otherSections = sections.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHeader
        title={section.title}
        description={section.description}
        image={{ src: section.image, alt: "" }}
        parent={{ label: "All sections", href: "/sections" }}
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            What this section does
          </h2>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed text-neutral-700">
            {section.fullDescription}
          </p>
          <h2 className="mb-6 mt-12 text-2xl font-bold tracking-tight text-neutral-950 lg:text-3xl">
            Programs
          </h2>
          <ProgramList programs={section.programs} />
        </div>
      </section>
      <section className="border-t border-neutral-200 bg-white py-10 lg:py-14">
        <div className="container">
          <h2 className="text-2xl font-bold text-neutral-950">Other sections</h2>
          <ul className="mt-4 border-t border-neutral-300">
            {otherSections.map((item) => (
              <li key={item.id} className="border-b border-neutral-300">
                <Link href={`/sections/${item.slug}`} className="group block py-4">
                  <span className="block text-lg font-semibold text-primary-500 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="text-neutral-700">{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand
        title={`Speak to the ${section.shortTitle} team`}
        description="Call or message us about any of these programs."
      />
    </>
  );
}
