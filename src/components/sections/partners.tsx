import Image from "next/image";

const partners = [
  { src: "/images/logo8.jpg", name: "Ministry of Public Health" },
  { src: "/images/logo1.gif", name: "GIZ" },
  { src: "/images/logo3.png", name: "USAID" },
  { src: "/images/logo4.png", name: "WHO" },
  { src: "/images/logo5.png", name: "KfW" },
  { src: "/images/logo9.jpg", name: "Universal Health Coverage" },
];

export function PartnersSection() {
  return (
    <section aria-labelledby="partners-heading" className="border-b border-neutral-200 bg-white">
      <div className="container flex flex-col gap-5 py-8 lg:flex-row lg:items-center lg:gap-12">
        <h2 id="partners-heading" className="shrink-0 text-lg font-bold text-neutral-950">
          Our partners
        </h2>
        <ul className="grid flex-1 grid-cols-3 items-center gap-x-6 gap-y-5 sm:grid-cols-6">
          {partners.map((partner) => (
            <li key={partner.name} className="relative h-12">
              <Image
                src={partner.src}
                alt={partner.name}
                fill
                sizes="160px"
                className="object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
