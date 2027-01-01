import Image from "next/image";
import Link from "next/link";

const work = [
  {
    title: "Medicines that reach every district",
    description:
      "We buy, store and check essential medicines, then deliver them to community pharmacies across the region.",
    href: "/sections/pharmaceutical-product-management",
    link: "Pharmaceutical management",
    image: "/images/096A0566.jpg",
    alt: "A worker in a white coat checking stock between full shelves in the medicine store",
  },
  {
    title: "Trained health workers",
    description: "We run training and refresher courses and support health promotion in communities.",
    href: "/sections/health-promotion-partnership-support",
    link: "Health promotion",
    image: "/images/management1.jpg",
    alt: "Participants seated around tables during a presentation",
  },
  {
    title: "Care people can afford",
    description: "We support Universal Health Coverage, from the Health Voucher to dialysis.",
    href: "/sections/universal-health-coverage",
    link: "Health coverage",
    image: "/images/front4.jpg",
    alt: "An official reading a speech at a Health Voucher ceremony",
  },
];

export function OurWorkSection() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">Our work</h2>
        <div className="mt-6 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[1.7fr_1fr] lg:grid-rows-2 lg:gap-x-10">
          {work.map((item, index) => (
            <article
              key={item.href}
              className={
                index === 0
                  ? "flex flex-col lg:row-span-2"
                  : "grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 lg:flex lg:flex-col lg:gap-0"
              }
            >
              <div
                className={
                  index === 0
                    ? "relative -mx-4 aspect-[3/2] sm:mx-0 lg:aspect-auto lg:min-h-110 lg:flex-1"
                    : "relative aspect-square self-start lg:self-stretch lg:aspect-[2/1]"
                }
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 1024px) 58vw, 100vw"
                      : "(min-width: 1024px) 34vw, 40vw"
                  }
                  className="object-cover"
                />
              </div>
              <div className={index === 0 ? "mt-4" : "lg:mt-4"}>
                <h3
                  className={`font-bold text-neutral-950 ${index === 0 ? "text-2xl" : "text-lg lg:text-xl"}`}
                >
                  {item.title}
                </h3>
                <p className="mt-1 max-w-[60ch] leading-relaxed text-neutral-700">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-1 inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
                >
                  {item.link}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
