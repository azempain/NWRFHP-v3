import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    title: "Visit a health facility",
    description:
      "Go to any enrolled government health facility. For dialysis, go to the Bamenda Reference Hospital.",
  },
  {
    title: "Register for the service",
    description:
      "Pay FCFA 6,000 for the Health Voucher or FCFA 15,000 for a year of dialysis. Children aged 0-5 need no registration.",
  },
  {
    title: "Receive your care",
    description: "Staff at the facility provide the services included in your package.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-primary-50/60 py-12 lg:py-20">
      <div className="container grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="relative -mx-4 aspect-[3/2] sm:mx-0">
          <Image
            src="/images/delivery.jpg"
            alt="Officials and health workers standing behind three new delivery beds"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            How to get care
          </h2>
          <ol className="mt-6 lg:mt-8">
            {steps.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-primary-200 py-5"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-bold leading-none text-primary-500"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-neutral-950">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-neutral-700">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/health#questions"
            className="font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
          >
            Read common questions
          </Link>
        </div>
      </div>
    </section>
  );
}
