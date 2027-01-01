import { Logo } from "@/components/shared/logo";
import { siteConfig } from "@/config/site";
import Link from "next/link";

const linkGroups = [
  { title: "Our sections", links: siteConfig.footerLinks.sections },
  { title: "Programs", links: siteConfig.footerLinks.programs },
  { title: "Organization", links: siteConfig.footerLinks.organization },
];

const socialLinks = [
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "WhatsApp", href: siteConfig.contact.whatsapp.link },
];

const linkClass = "inline-block py-1.5 text-[0.9375rem] text-primary-100 hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-primary-950 text-white">
      <div className="container grid gap-10 py-12 lg:grid-cols-[1.4fr_3fr] lg:gap-16 lg:py-16">
        <div>
          <Logo variant="light" showTagline={false} />
          <address className="mt-5 flex flex-col items-start not-italic">
            <p className="max-w-[26ch] py-1.5 text-[0.9375rem] text-primary-100">
              {siteConfig.location.fullAddress}
            </p>
            <a href={`tel:${siteConfig.contact.phone.primaryRaw}`} className={linkClass}>
              {siteConfig.contact.phone.primary}
            </a>
            <a href={`mailto:${siteConfig.contact.email.primary}`} className={linkClass}>
              {siteConfig.contact.email.primary}
            </a>
          </address>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
          {linkGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-2 text-base font-bold">{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-primary-100">
            &copy; {new Date().getFullYear()} {siteConfig.fullName}
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
