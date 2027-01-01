"use client";

import { FeaturedStaffCard, StaffCard } from "@/components/gallery/staff-card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { staff, staffGroups, type StaffMember } from "@/data/staff";
import Image from "next/image";
import { useState } from "react";

export function StaffDirectory() {
  const [selected, setSelected] = useState<StaffMember | null>(null);

  return (
    <div id="staff" className="scroll-mt-20">
      {staffGroups.map(({ id, icon: Icon, ...group }) => {
        const members = staff.filter((member) => member.group === id);

        return (
          <section key={id} aria-labelledby={`${id}-heading`} className="py-12 lg:py-16 even:bg-white">
            <div className="container">
              <div className="mx-auto mb-10 max-w-3xl text-center">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-primary-600 uppercase">
                  <Icon className="h-4 w-4" />
                  {group.badge}
                </span>
                <h2
                  id={`${id}-heading`}
                  className="mb-4 text-2xl font-bold text-neutral-900 sm:text-3xl lg:text-4xl"
                >
                  {group.title} <span className="text-gradient">{group.titleHighlight}</span>
                </h2>
                <p className="text-neutral-600">{group.description}</p>
              </div>

              {id === "administrator" ? (
                <div className="mx-auto max-w-5xl">
                  {members.map((member) => (
                    <FeaturedStaffCard key={member.id} member={member} onSelect={setSelected} />
                  ))}
                </div>
              ) : (
                <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
                  {members.map((member) => (
                    <li
                      key={member.id}
                      className="w-[calc(50%-0.5rem)] md:w-[calc(33.333%-1rem)] lg:w-[calc(25%-1.125rem)]"
                    >
                      <StaffCard member={member} onSelect={setSelected} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        );
      })}

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        {selected && (
          <DialogContent className="max-h-[90vh] gap-0 overflow-y-auto border-0 bg-white p-0 sm:max-w-xl">
            <div className="relative h-[60vh] w-full bg-neutral-100">
              <Image
                src={selected.image}
                alt={selected.name}
                fill
                className="object-contain"
                sizes="(max-width: 640px) 100vw, 576px"
              />
            </div>
            <div className="p-6">
              <DialogTitle className="mb-2 text-xl leading-tight font-bold text-neutral-900 uppercase">
                {selected.name}
              </DialogTitle>
              <DialogDescription className="text-neutral-600 uppercase">
                {selected.role}
              </DialogDescription>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
