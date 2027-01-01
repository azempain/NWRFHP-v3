import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { ProgramList } from "@/components/shared/program-list";
import { sections } from "@/data/sections";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Programs | NWRFHP",
  description:
    "Medicine supply, training, health promotion and health coverage programs run by NWRFHP in the North West Region.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHeader
        title="Our programs"
        description="From medicine supply to dialysis, our programs are run by three sections that work together across the North West Region."
        image={{
          src: "/images/096A0566.jpg",
          alt: "A worker in a white coat between full shelves in the medicine store",
        }}
      />
      {sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="bg-white py-12 even:bg-primary-50/60 lg:py-20"
        >
          <div className="container">
            <div className="mb-8 lg:mb-10">
              <h2
                id={`${section.id}-heading`}
                className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl"
              >
                {section.title}
              </h2>
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-neutral-700">
                {section.description}
              </p>
              <Link
                href={`/sections/${section.slug}`}
                className="mt-2 inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
              >
                About this section
              </Link>
            </div>
            <ProgramList programs={section.programs} />
          </div>
        </section>
      ))}
      <ContactBand
        title="Want to take part or refer someone?"
        description="Our team can explain who each program is for and how to join."
      />
    </>
  );
}
