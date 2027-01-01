"use client";

import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { sections } from "@/data/sections";
import { ChevronDown, Menu, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const linksBefore = [{ href: "/health", label: "Services & Prices" }];
const linksAfter = [
  { href: "/about", label: "About Us" },
  { href: "/articles", label: "Articles" },
  { href: "/gallery", label: "Staff Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const programsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsProgramsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isProgramsOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!programsRef.current?.contains(event.target as Node)) setIsProgramsOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsProgramsOpen(false);
      programsRef.current?.querySelector("button")?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isProgramsOpen]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const renderDesktopLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      key={href}
      href={href}
      aria-current={isCurrent(href) ? "page" : undefined}
      className="flex h-full items-center border-b-3 border-transparent px-3 text-[0.9375rem] font-medium text-neutral-800 hover:text-primary-500 aria-[current=page]:border-primary-500 aria-[current=page]:text-primary-500"
    >
      {label}
    </Link>
  );

  const renderMobileLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      key={href}
      href={href}
      onClick={() => setIsMenuOpen(false)}
      aria-current={isCurrent(href) ? "page" : undefined}
      className="block border-b border-neutral-200 py-4 text-lg font-semibold text-neutral-900 aria-[current=page]:text-primary-500"
    >
      {label}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-9999 border-b border-neutral-200 bg-white">
      <div className="container flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden h-full items-center whitespace-nowrap xl:flex">
          {linksBefore.map(renderDesktopLink)}

          <div ref={programsRef} className="relative h-full">
            <button
              type="button"
              aria-expanded={isProgramsOpen}
              aria-controls="programs-menu"
              onClick={() => setIsProgramsOpen((open) => !open)}
              className="flex h-full items-center gap-1 border-b-3 border-transparent px-3 text-[0.9375rem] font-medium text-neutral-800 hover:text-primary-500 aria-expanded:text-primary-500"
            >
              Our Programs
              <ChevronDown
                aria-hidden="true"
                className={`size-4 transition-transform ${isProgramsOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isProgramsOpen && (
              <div
                id="programs-menu"
                className="absolute left-1/2 top-full w-200 -translate-x-1/2 whitespace-normal border border-neutral-200 bg-white p-8 shadow-lg"
              >
                <div className="grid grid-cols-3 gap-8">
                  {sections.map((section) => (
                    <div key={section.id}>
                      <Link
                        href={`/sections/${section.slug}`}
                        className="block border-b-2 border-primary-500 pb-3 font-bold text-neutral-900 hover:text-primary-500"
                      >
                        {section.shortTitle}
                      </Link>
                      <ul className="mt-2">
                        {section.programs.map((program) => (
                          <li key={program.id}>
                            <Link
                              href={`/programs/${program.slug}`}
                              className="block py-2 text-[0.9375rem] text-neutral-700 hover:text-primary-500 hover:underline"
                            >
                              {program.shortTitle}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <Link
                  href="/programs"
                  className="mt-6 inline-block font-semibold text-primary-500 underline underline-offset-4"
                >
                  See all programs
                </Link>
              </div>
            )}
          </div>

          {linksAfter.map(renderDesktopLink)}

          <Button asChild size="sm" className="ml-4">
            <a href={`tel:${siteConfig.contact.phone.primaryRaw}`}>
              <Phone aria-hidden="true" />
              Call us
            </a>
          </Button>
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <Button asChild size="icon">
            <a href={`tel:${siteConfig.contact.phone.primaryRaw}`} aria-label="Call us">
              <Phone className="size-5" />
            </a>
          </Button>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="w-full gap-0 border-l-0 bg-white p-0 sm:w-100"
            >
              <SheetTitle className="flex h-16 shrink-0 items-center border-b border-neutral-200 px-4 text-lg font-bold">
                Menu
              </SheetTitle>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 pb-6">
                {linksBefore.map(renderMobileLink)}
                {sections.map((section) => (
                  <details key={section.id} className="group border-b border-neutral-200">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-semibold text-neutral-900 [&::-webkit-details-marker]:hidden">
                      {section.shortTitle}
                      <ChevronDown
                        aria-hidden="true"
                        className="size-5 text-neutral-500 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="pb-3">
                      {section.programs.map((program) => (
                        <li key={program.id}>
                          <Link
                            href={`/programs/${program.slug}`}
                            onClick={() => setIsMenuOpen(false)}
                            className="block py-3 pl-4 text-neutral-700"
                          >
                            {program.shortTitle}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href={`/sections/${section.slug}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="block py-3 pl-4 font-semibold text-primary-500"
                        >
                          About this section
                        </Link>
                      </li>
                    </ul>
                  </details>
                ))}
                {linksAfter.map(renderMobileLink)}
                {renderMobileLink({ href: "/socials", label: "Social Committee" })}
              </nav>
              <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-neutral-200 p-4">
                <Button asChild>
                  <a href={`tel:${siteConfig.contact.phone.primaryRaw}`}>
                    <Phone aria-hidden="true" />
                    Call us
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={siteConfig.contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
