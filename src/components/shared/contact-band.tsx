import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { MessageCircle, Phone } from "lucide-react";

interface ContactBandProps {
  title: string;
  description: string;
}

export function ContactBand({ title, description }: ContactBandProps) {
  return (
    <section className="bg-primary-500 text-white">
      <div className="container flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16 lg:py-14">
        <div>
          <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">{title}</h2>
          <p className="mt-2 max-w-[60ch] text-lg text-primary-50">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button asChild size="lg" variant="white">
            <a href={`tel:${siteConfig.contact.phone.primaryRaw}`}>
              <Phone aria-hidden="true" />
              {siteConfig.contact.phone.primary}
            </a>
          </Button>
          <Button asChild size="lg" variant="white">
            <a href={siteConfig.contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
