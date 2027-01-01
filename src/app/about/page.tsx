import { PartnersSection } from "@/components/sections";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { StatStrip } from "@/components/shared/stat-strip";
import { siteConfig } from "@/config/site";
import { milestones } from "@/data/milestones";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | NWRFHP",
  description:
    "The North West Regional Fund for Health Promotion has worked for affordable, quality healthcare in Cameroon's North West Region since 1987.",
};

const stats = [
  { value: `${siteConfig.stats.communityPharmacies}`, label: "community pharmacies, from 59 at the start" },
  { value: `${siteConfig.stats.populationServed}M`, label: "people served" },
  { value: "90%", label: "of the region covered" },
  { value: `${siteConfig.stats.medicineAvailability}%`, label: "medicine availability" },
];

const purpose = [
  {
    title: "Vision",
    text: "To provide sustainable quality healthcare for the population of the North West Region.",
  },
  {
    title: "Mission",
    text: "To assist the Ministry of Public Health in promoting access to quality healthcare of the population of the North West Region by stimulating the performance of the health system.",
  },
  {
    title: "Values",
    text: "Collaboration, communication, openness, respect, partnership, and outcome-focused decision making.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About NWRFHP"
        description="The North West Regional Fund for Health Promotion is a Public Interest Group. It brings together the state, technical and financial partners, and the communities of Cameroon's North West Region."
        image={{
          src: "/assets/article_1/truck-staff.jpg",
          alt: "NWRFHP staff in front of the 17-ton truck at the head office in Bamenda",
        }}
      />
      <StatStrip label="NWRFHP in numbers" stats={stats} />

      <section className="bg-white py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
          {purpose.map((item) => (
            <div key={item.title} className="border-t-2 border-primary-500 pt-4">
              <h2 className="text-2xl font-bold text-neutral-950">{item.title}</h2>
              <p className="mt-2 text-lg leading-relaxed text-neutral-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-50/60 py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
              Our history
            </h2>
            <p className="mt-4 max-w-[55ch] leading-relaxed text-neutral-700">
              We were set up in 1987 to give the region a constant supply of quality essential
              medicines, in line with the Bamako Initiative.
            </p>
          </div>
          <ol className="border-t border-neutral-300">
            {milestones.map((milestone) => (
              <li
                key={milestone.year}
                className="grid grid-cols-[4.5rem_1fr] gap-4 border-b border-neutral-300 py-5 lg:grid-cols-[7rem_1fr]"
              >
                <span className="font-display text-2xl font-bold text-primary-500 lg:text-3xl">
                  {milestone.year}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-neutral-950">{milestone.title}</h3>
                  <p className="mt-1 leading-relaxed text-neutral-700">{milestone.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative -mx-4 aspect-[3/2] sm:mx-0">
            <Image
              src="/images/front2.jpg"
              alt="Staff and partners around a conference table"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
              How we work
            </h2>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-neutral-700">
              We use practical, scientifically sound and socially acceptable methods. Communities
              take a full part in how services are run, at a cost they can afford.
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-8">
              {[
                { label: "Meet our staff", href: "/gallery" },
                { label: "See our sections", href: "/sections" },
                { label: "Life at the Fund", href: "/socials" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-2 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <PartnersSection />
      <ContactBand
        title="Work with us"
        description="We welcome partners who share our aim of affordable, quality care for the region."
      />
    </>
  );
}
