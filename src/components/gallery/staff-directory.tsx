"use client";

import { StaffCard } from "@/components/gallery/staff-card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { staff, staffGroups, type StaffMember } from "@/data/staff";
import Image from "next/image";
import { useState } from "react";

export function StaffDirectory() {
  const [selected, setSelected] = useState<StaffMember | null>(null);

  return (
    <div id="staff" className="scroll-mt-16 bg-white py-10 lg:scroll-mt-20 lg:py-16">
      <div className="container grid grid-cols-1 gap-12 lg:gap-16">
        {staffGroups.map((group) => (
          <section
            key={group.id}
            aria-labelledby={`${group.id}-heading`}
            className="border-t-2 border-primary-500 pt-4"
          >
            <h2
              id={`${group.id}-heading`}
              className="text-2xl font-bold tracking-tight text-neutral-950 lg:text-3xl"
            >
              {group.title}
            </h2>
            <ul
              className={
                group.id === "administrator"
                  ? "mt-5 max-w-4xl"
                  : "mt-5 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-8"
              }
            >
              {staff
                .filter((member) => member.group === group.id)
                .map((member) => (
                  <li key={member.id}>
                    <StaffCard
                      member={member}
                      featured={group.id === "administrator"}
                      onSelect={setSelected}
                    />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-h-[92vh] gap-0 overflow-y-auto border-0 bg-white p-0 sm:max-w-xl">
            <div className="relative h-[60vh] w-full bg-neutral-100">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                sizes="(min-width: 640px) 576px, 100vw"
                className="object-contain"
              />
            </div>
            <div className="p-5 sm:p-6">
              <DialogTitle className="text-xl font-bold text-neutral-950">
                {selected.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-base text-neutral-700">
                {selected.role}
              </DialogDescription>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
