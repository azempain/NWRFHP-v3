import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";

export function VisitUsSection() {
  const { contact, location } = siteConfig;

  return (
    <section className="bg-primary-50/60">
      <div className="container grid grid-cols-1 gap-8 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div className="lg:self-center">
          <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
            Talk to us
          </h2>
          <p className="mt-3 max-w-[48ch] text-lg leading-relaxed text-neutral-700">
            Ask about a service, or find the community pharmacy closest to you.
          </p>
          <dl className="mt-6 grid gap-4">
            <div>
              <dt className="text-neutral-600">Phone and WhatsApp</dt>
              <dd className="font-display text-2xl font-bold text-neutral-950">
                {contact.phone.primary}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-600">Office</dt>
              <dd className="text-lg font-semibold text-neutral-950">{location.fullAddress}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href={`tel:${contact.phone.primaryRaw}`}>
                <Phone aria-hidden="true" />
                Call
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={location.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" />
                Directions
              </a>
            </Button>
          </div>
        </div>
        <div className="relative -mx-4 aspect-[16/10] sm:mx-0">
          <Image
            src="/images/head-office.jpg"
            alt="NWRFHP head office in Bamenda with delivery vehicles parked outside"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
