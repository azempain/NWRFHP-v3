import type { StaffMember } from "@/data/staff";
import Image from "next/image";

interface StaffCardProps {
  member: StaffMember;
  onSelect: (member: StaffMember) => void;
}

export function StaffCard({ member, onSelect }: StaffCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member)}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-left transition-colors duration-300 hover:border-primary-300"
    >
      <div className="relative h-60 w-full overflow-hidden bg-neutral-100 sm:h-80 lg:h-96">
        <Image
          src={member.image}
          alt=""
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="mb-1.5 text-sm font-semibold text-neutral-900 uppercase transition-colors group-hover:text-primary-600 sm:text-base">
          {member.name}
        </h3>
        <p className="text-xs text-neutral-500 uppercase">{member.role}</p>
      </div>
    </button>
  );
}

export function FeaturedStaffCard({ member, onSelect }: StaffCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(member)}
      className="group grid w-full cursor-pointer overflow-hidden rounded-2xl bg-linear-to-br from-primary-600 via-primary-700 to-primary-900 text-left md:grid-cols-2"
    >
      <div className="relative h-96 overflow-hidden lg:h-120">
        <Image
          src={member.image}
          alt=""
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div className="flex flex-col justify-center p-6 text-white md:p-10">
        <h3 className="mb-3 text-xl font-bold uppercase transition-colors group-hover:text-accent-300 md:text-2xl lg:text-3xl">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-white/80 uppercase">{member.role}</p>
      </div>
    </button>
  );
}
