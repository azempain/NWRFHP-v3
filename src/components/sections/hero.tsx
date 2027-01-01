import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { uhcPackages } from "@/data/uhc-packages";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const priceOrder = [2, 4, 1, 3, 5];
const prices = priceOrder.flatMap((id) => uhcPackages.filter((item) => item.id === id));

export function HeroSection() {
  return (
    <section className="lg:bg-[linear-gradient(to_right,white_50%,var(--color-primary-500)_50%)]">
      <div className="container grid grid-cols-1 lg:grid-cols-2">
        <div className="py-8 lg:py-16 lg:pr-16">
          <h1 className="text-[2.125rem] font-extrabold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl xl:text-[3.5rem]">
            Healthcare you can afford, across the North West Region
          </h1>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-neutral-700 lg:mt-6">
            NWRFHP works with the Ministry of Public Health to keep medicines, maternity care and
            dialysis within reach of every family.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <Button asChild size="lg">
              <a href={`tel:${siteConfig.contact.phone.primaryRaw}`}>
                <Phone aria-hidden="true" />
                <span>
                  Call <span className="sm:hidden">us</span>
                  <span className="hidden sm:inline">{siteConfig.contact.phone.primary}</span>
                </span>
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={siteConfig.contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
          </div>
          <div className="relative mt-10 hidden aspect-[16/9] lg:block">
            <Image
              src="/images/096A0599.jpg"
              alt="Staff checking delivery papers beside boxes of medicines at the NWRFHP store"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 1px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="-mx-4 bg-primary-500 px-4 py-8 text-white sm:-mx-6 sm:px-6 lg:mx-0 lg:flex lg:flex-col lg:py-16 lg:pl-16 lg:pr-0">
          <h2 className="text-2xl font-bold lg:text-3xl">What you pay</h2>
          <p className="mt-1 text-primary-100">At enrolled government health facilities</p>
          <ul className="mt-5 border-t border-white/40 lg:mt-8 lg:flex lg:flex-1 lg:flex-col">
            {prices.map((item) => (
              <li key={item.id} className="border-b border-white/25 lg:flex-1">
                <Link
                  href={item.href}
                  className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4 focus-visible:outline-white lg:h-full"
                >
                  <span>
                    <span className="block text-base font-semibold group-hover:underline lg:text-lg">
                      {item.service}
                    </span>
                    <span className="mt-0.5 block text-sm text-primary-100">{item.priceNote}</span>
                  </span>
                  <span className="whitespace-nowrap text-right font-display text-xl font-bold lg:text-[1.75rem]">
                    {item.price}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/health"
            className="mt-6 inline-flex items-center gap-2 self-start font-semibold underline underline-offset-4 focus-visible:outline-white"
          >
            See what each service covers
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
