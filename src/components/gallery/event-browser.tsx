"use client";

import { EventLightbox } from "@/components/gallery/event-lightbox";
import { Button } from "@/components/ui/button";
import { eventCategories, galleryEvents } from "@/data/gallery";
import Image from "next/image";
import { useState } from "react";

const initialCount = 6;

export function EventBrowser() {
  const [category, setCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const events = galleryEvents.filter(
    (event) => category === "all" || event.category === category
  );
  const visible = showAll ? events : events.slice(0, initialCount);

  return (
    <section id="activities" className="scroll-mt-16 bg-white pb-12 lg:scroll-mt-20 lg:pb-20">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight text-neutral-950 lg:text-4xl">
          Activities and events
        </h2>
        <div role="group" aria-label="Filter photos" className="mt-5 flex flex-wrap gap-2">
          {eventCategories.map((item) => (
            <Button
              key={item.value}
              variant={category === item.value ? "default" : "outline"}
              aria-pressed={category === item.value}
              onClick={() => {
                setCategory(item.value);
                setShowAll(false);
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
          {visible.map((event, index) => (
            <li key={event.id}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group block w-full cursor-pointer text-left"
              >
                <span className="relative block aspect-[3/2] bg-neutral-100">
                  <Image
                    src={event.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover"
                  />
                </span>
                <span className="mt-2 block font-semibold leading-snug text-neutral-950 group-hover:text-primary-500 group-hover:underline lg:text-lg">
                  {event.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {visible.length < events.length && (
          <Button variant="outline" size="lg" className="mt-8" onClick={() => setShowAll(true)}>
            Show {events.length - visible.length} more
          </Button>
        )}
      </div>
      <EventLightbox events={events} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  );
}
