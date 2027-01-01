import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { sections } from "@/data/sections";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Sections | NWRFHP",
  description:
    "The three sections of NWRFHP: pharmaceutical management, health promotion and Universal Health Coverage.",
};

export default function SectionsPage() {
  return (
    <>
      <PageHeader
        title="Our sections"
        description="NWRFHP is organised into three sections. Each one runs its own programs and answers for its own results."
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-12 lg:gap-16">
          {sections.map((section) => (
            <article
              key={section.id}
              className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16"
            >
              <div className="relative -mx-4 aspect-[3/2] bg-neutral-100 sm:mx-0">
                <Image
                  src={section.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-neutral-950 lg:text-3xl">
                  <Link href={`/sections/${section.slug}`} className="hover:text-primary-500">
                    {section.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
                  {section.description}
                </p>
                <ul className="mt-4 border-t border-neutral-300">
                  {section.programs.map((program) => (
                    <li key={program.id} className="border-b border-neutral-300">
                      <Link
                        href={`/programs/${program.slug}`}
                        className="block py-3 font-semibold text-primary-500 hover:underline"
                      >
                        {program.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactBand
        title="Need the right person?"
        description="Tell us what you need and we will connect you with the section in charge."
      />
    </>
  );
}
