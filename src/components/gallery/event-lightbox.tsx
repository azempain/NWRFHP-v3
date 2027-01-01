"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { eventCategories, type GalleryEvent } from "@/data/gallery";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface EventLightboxProps {
  events: GalleryEvent[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

export function EventLightbox({ events, index, onIndexChange }: EventLightboxProps) {
  if (index === null || !events[index]) return null;

  const event = events[index];
  const details = [
    { icon: Calendar, label: "Date", value: event.date },
    { icon: MapPin, label: "Location", value: event.location },
  ];
  const step = (offset: number) =>
    onIndexChange((index + offset + events.length) % events.length);

  return (
    <Dialog open onOpenChange={(open) => !open && onIndexChange(null)}>
      <DialogContent
        className="flex max-h-[90vh] flex-col gap-0 overflow-y-auto border-0 bg-white p-0 sm:max-w-5xl md:flex-row md:overflow-hidden"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <div className="relative h-64 w-full shrink-0 sm:h-80 md:h-auto md:min-h-[500px] md:w-3/5">
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 60vw"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 md:overflow-y-auto md:p-8">
          <Badge variant="secondary" className="mb-4 w-fit bg-primary-50 text-primary-700">
            {eventCategories.find((category) => category.value === event.category)?.label}
          </Badge>
          <DialogTitle className="mb-4 text-xl leading-tight font-bold text-neutral-900 sm:text-2xl">
            {event.title}
          </DialogTitle>
          <DialogDescription className="mb-6 text-base leading-relaxed text-neutral-600">
            {event.description}
          </DialogDescription>

          <div className="mb-6 space-y-3">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-50">
                  <Icon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-neutral-500">{label}</p>
                  <p className="font-medium text-neutral-900">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto space-y-4 border-t border-neutral-100 pt-6">
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="icon"
                aria-label="Previous event"
                onClick={() => step(-1)}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <span className="text-sm text-neutral-500">
                {index + 1} / {events.length}
              </span>
              <Button
                variant="outline"
                size="icon"
                aria-label="Next event"
                onClick={() => step(1)}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
            <Button asChild className="w-full">
              <Link href="/programs">
                View Programs
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
