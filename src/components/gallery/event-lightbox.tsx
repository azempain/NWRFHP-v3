"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { GalleryEvent } from "@/data/gallery";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface EventLightboxProps {
  events: GalleryEvent[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

export function EventLightbox({ events, index, onIndexChange }: EventLightboxProps) {
  if (index === null || !events[index]) return null;

  const event = events[index];
  const step = (offset: number) =>
    onIndexChange((index + offset + events.length) % events.length);

  return (
    <Dialog open onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent
        className="max-h-[92vh] gap-0 overflow-y-auto border-0 bg-white p-0 sm:max-w-4xl"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="relative h-[55vh] w-full bg-neutral-950">
          <Image
            key={event.id}
            src={event.image}
            alt={event.title}
            fill
            sizes="(min-width: 640px) 896px, 100vw"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <DialogTitle className="text-xl font-bold text-neutral-950">{event.title}</DialogTitle>
            <DialogDescription className="mt-1 text-base text-neutral-700">
              {event.description}
            </DialogDescription>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="outline" size="icon" aria-label="Previous photo" onClick={() => step(-1)}>
              <ChevronLeft aria-hidden="true" />
            </Button>
            <span className="text-neutral-600">
              {index + 1} of {events.length}
            </span>
            <Button variant="outline" size="icon" aria-label="Next photo" onClick={() => step(1)}>
              <ChevronRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
