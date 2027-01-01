import type { Program } from "@/data/sections";
import Image from "next/image";
import Link from "next/link";

export function ProgramList({ programs }: { programs: Program[] }) {
  return (
    <ul
      className={`grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-10 ${
        programs.length === 4 ? "lg:grid-cols-4 lg:gap-x-8" : "lg:grid-cols-3"
      }`}
    >
      {programs.map((program) => (
        <li
          key={program.id}
          className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 md:flex md:flex-col"
        >
          <div className="relative aspect-square self-start bg-neutral-100 md:aspect-[3/2] md:w-full">
            <Image
              src={program.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 40vw"
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold leading-snug text-neutral-950 lg:text-xl">
              <Link
                href={`/programs/${program.slug}`}
                className="underline decoration-primary-200 underline-offset-4 hover:text-primary-500 hover:decoration-primary-500"
              >
                {program.title}
              </Link>
            </h3>
            <p className="mt-2 line-clamp-4 leading-relaxed text-neutral-700 md:line-clamp-none">
              {program.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
