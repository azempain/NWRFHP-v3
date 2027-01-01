import type { StaffMember } from "@/data/staff";
import Image from "next/image";

interface StaffCardProps {
  member: StaffMember;
  featured?: boolean;
  onSelect: (member: StaffMember) => void;
}

export function StaffCard({ member, featured = false, onSelect }: StaffCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member)}
      className={`group w-full cursor-pointer text-left ${
        featured ? "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center sm:gap-8" : "block"
      }`}
    >
      <span
        className={`relative block bg-neutral-100 ${featured ? "aspect-[3/2]" : "aspect-square"}`}
      >
        <Image
          src={member.image}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw"
              : "(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
          }
          className="object-cover object-top"
        />
      </span>
      <span className={featured ? "block" : "mt-2 block"}>
        <span
          className={`block font-semibold leading-snug text-neutral-950 group-hover:text-primary-500 group-hover:underline ${
            featured ? "font-display text-2xl lg:text-3xl" : ""
          }`}
        >
          {member.name}
        </span>
        <span
          className={`mt-0.5 block text-neutral-600 ${featured ? "text-lg" : "text-sm leading-snug"}`}
        >
          {member.role}
        </span>
      </span>
    </button>
  );
}
