import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { committeeHead, committeeMembers } from "@/data/social-committee";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Life at the Fund | NWRFHP",
  description: "Staff celebrations and the social committee of NWRFHP.",
};

const committee = [{ ...committeeHead, role: "Head of the social committee" }, ...committeeMembers];

const photos = [
  { src: "/images/social6.jpg", alt: "Colleagues in matching blue dresses holding gift bags" },
  { src: "/images/social3.jpg", alt: "Five colleagues in matching blue dresses" },
  { src: "/images/social7.jpg", alt: "A speech at the high table during a staff celebration" },
  { src: "/images/medalists2.jpg", alt: "Medal recipients holding flowers with guests" },
  { src: "/images/social10.jpg", alt: "Staff seated around tables in the hall" },
  { src: "/images/social12.jpg", alt: "Three guests in traditional dress at the high table" },
];

export default function SocialsPage() {
  return (
    <>
      <PageHeader
        title="Life at the Fund"
        description="Strong teams give better service. Our social committee brings colleagues together to celebrate, recognise good work and support each other."
        image={{
          src: "/images/social1.jpg",
          alt: "A line of colleagues in matching blue dresses at a staff celebration",
        }}
      />
      <section className="bg-white py-12 lg:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            Social committee
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
            {committee.map((member) => (
              <li key={member.id}>
                <div className="relative aspect-square bg-neutral-100">
                  <Image
                    src={member.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-2 text-base font-semibold leading-snug text-neutral-950">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm leading-snug text-neutral-600">{member.role}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/gallery#staff"
            className="mt-6 inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
          >
            See all staff
          </Link>
        </div>
      </section>
      <section className="bg-primary-50/60 py-12 lg:py-20">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            Celebrations
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-6">
            {photos.map((photo) => (
              <li key={photo.src} className="relative aspect-[4/3] bg-neutral-100">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 50vw"
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand
        title="Want to join or support us?"
        description="Call or message us to ask about working with NWRFHP."
      />
    </>
  );
}
