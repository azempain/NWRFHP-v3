import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  image?: { src: string; alt: string; position?: string };
  parent?: { label: string; href: string };
  children?: ReactNode;
}

export function PageHeader({ title, description, image, parent, children }: PageHeaderProps) {
  return (
    <section className="border-b border-neutral-200 bg-white">
      <div
        className={`container grid grid-cols-1 gap-8 py-8 lg:py-14 ${
          image ? "lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16" : ""
        }`}
      >
        <div>
          {parent && (
            <nav aria-label="Breadcrumb" className="mb-3">
              <Link
                href={parent.href}
                className="inline-block py-1 font-semibold text-primary-500 underline underline-offset-4 hover:text-primary-700"
              >
                {parent.label}
              </Link>
            </nav>
          )}
          <h1 className="max-w-[20ch] text-[2.125rem] font-extrabold leading-[1.08] tracking-tight text-neutral-950 sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-neutral-700">
              {description}
            </p>
          )}
          {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative -mx-4 aspect-[3/2] bg-neutral-100 sm:mx-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={`object-cover ${image.position ?? ""}`}
            />
          </div>
        )}
      </div>
    </section>
  );
}
