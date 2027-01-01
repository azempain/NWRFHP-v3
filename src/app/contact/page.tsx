import { PartnersSection } from "@/components/sections";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | NWRFHP",
  description:
    "Call, message, email or visit the North West Regional Fund for Health Promotion in Bamenda.",
};

const { contact, location } = siteConfig;
const { lat, lng } = location.coordinates;

const emails = [
  { label: "General enquiries", address: contact.email.primary },
  { label: "Partnerships", address: contact.email.partnerships },
  { label: "Recruitment", address: contact.email.recruitment },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        description="For health services, medicine supplies, bulk orders or partnerships, call or message us and we will direct you."
        image={{
          src: "/images/head-office.jpg",
          alt: "NWRFHP head office in Bamenda with delivery vehicles parked outside",
        }}
      >
        <Button asChild size="lg">
          <a href={`tel:${contact.phone.primaryRaw}`}>
            <Phone aria-hidden="true" />
            {contact.phone.primary}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <a href={contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </a>
        </Button>
      </PageHeader>

      <section className="bg-white py-12 lg:py-20">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">Email</h2>
            <dl className="mt-4 border-t border-neutral-300">
              {emails.map((email) => (
                <div key={email.address} className="border-b border-neutral-300 py-4">
                  <dt className="text-neutral-600">{email.label}</dt>
                  <dd>
                    <a
                      href={`mailto:${email.address}`}
                      className="inline-block break-all py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
                    >
                      {email.address}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-10 text-3xl font-bold tracking-tight text-neutral-950">
              Opening hours
            </h2>
            <dl className="mt-4 border-t border-neutral-300">
              {[
                { days: "Monday to Friday", hours: "8:00 AM - 5:00 PM" },
                { days: "Saturday", hours: "9:00 AM - 1:00 PM" },
              ].map((item) => (
                <div
                  key={item.days}
                  className="flex justify-between gap-4 border-b border-neutral-300 py-4"
                >
                  <dt className="text-neutral-700">{item.days}</dt>
                  <dd className="font-semibold text-neutral-950">{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950">Visit our office</h2>
            <p className="mt-3 text-lg text-neutral-700">{location.fullAddress}</p>
            <iframe
              title="Map showing the NWRFHP office in Bamenda"
              src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="mt-5 h-80 w-full border border-neutral-200 bg-neutral-100 lg:h-96"
            />
            <Button asChild variant="outline" className="mt-5">
              <a href={location.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin aria-hidden="true" />
                Get directions
              </a>
            </Button>
          </div>
        </div>
      </section>
      <PartnersSection />
    </>
  );
}
