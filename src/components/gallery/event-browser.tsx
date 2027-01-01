"use client";

import { EventLightbox } from "@/components/gallery/event-lightbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { eventCategories, galleryEvents } from "@/data/gallery";
import { useInView } from "@/hooks/use-in-view";
import { Calendar, Camera, Filter, MapPin, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

const getCategoryIcon = (value: string) =>
  eventCategories.find((category) => category.value === value)?.icon ?? Camera;

export function EventBrowser() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref: filterRef, isInView: filterInView } = useInView();

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return galleryEvents.filter(
      (event) =>
        (selectedCategory === "all" || event.category === selectedCategory) &&
        [event.title, event.description, event.location].some((text) =>
          text.toLowerCase().includes(query)
        )
    );
  }, [selectedCategory, searchQuery]);

  return (
    <>

      <section className="py-10 bg-neutral-50 scroll-mt-25" id="activities">
        <div className="container">
          <div
            ref={filterRef}
            className="text-center max-w-3xl mx-auto mb-8"
          >
            <span
              className={`inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 rounded-full transition-animate ${filterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              Photo Gallery
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-animate ${filterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '100ms' }}
            >
              Activities &{" "}
              <span className="text-gradient">Events</span>
            </h2>
          </div>

          <div
            className={`flex flex-col gap-6 transition-animate ${filterInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '200ms' }}
          >
            {/* Search */}
            <div className="relative w-full max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
              <Input
                type="search"
                aria-label="Search events"
                placeholder="Search events, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white border-neutral-200 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-2">
              {eventCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? "default" : "outline"}
                      aria-pressed={selectedCategory === category.value}
                    size="sm"
                    onClick={() => setSelectedCategory(category.value)}
                    className={`rounded-full transition-all duration-300 ${
                      selectedCategory === category.value
                        ? "bg-primary-600 hover:bg-primary-700 text-white shadow-md"
                        : "bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 mr-2" />
                    {category.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Results count */}
          <div
            className={`mt-6 flex items-center justify-center gap-2 text-neutral-600 transition-animate ${filterInView ? 'opacity-100' : 'opacity-0'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <Filter className="h-4 w-4" />
            <span className="text-sm">
              Showing <strong className="text-neutral-900">{filteredEvents.length}</strong> events
              {selectedCategory !== "all" && (
                <span>
                  {" "}in{" "}
                  <Badge variant="secondary" className="ml-1">
                    {eventCategories.find((c) => c.value === selectedCategory)?.label}
                  </Badge>
                </span>
              )}
            </span>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="container">
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6"
          >
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event, index) => {
                const CategoryIcon = getCategoryIcon(event.category);
                return (
                  <div
                    key={event.id}
                    className="group transition-animate opacity-100 translate-y-0 hover:-translate-y-2"
                    style={{ transitionDelay: `${Math.min(index * 60, 600)}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(index)}
                      className="block w-full text-left cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-neutral-100 h-full"
                    >
                      {/* Image Container */}
                      <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden bg-neutral-100">
                        <Image
                          src={event.image}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-neutral-900/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        {/* Category Badge */}
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-white/90 text-neutral-800 backdrop-blur-sm text-xs">
                            <CategoryIcon className="w-3 h-3 mr-1" />
                            <span className="hidden sm:inline">{eventCategories.find((c) => c.value === event.category)?.label}</span>
                          </Badge>
                        </div>

                        {/* Hover overlay content */}
                        <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex items-center gap-2 text-white text-sm font-medium">
                            <Camera className="h-4 w-4" />
                            <span>View Details</span>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-3 sm:p-4 md:p-5">
                        <h3 className="font-bold text-neutral-900 mb-1 sm:mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors text-sm md:text-base">
                          {event.title}
                        </h3>
                        <p className="text-neutral-600 text-xs md:text-sm line-clamp-2 mb-2 sm:mb-3 hidden sm:block">
                          {event.description}
                        </p>
                        <div className="flex items-center gap-2 sm:gap-4 text-xs text-neutral-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {event.date}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span className="line-clamp-1">{event.location}</span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })
            ) : (
              <div
                className="col-span-full text-center py-20"
              >
                <Camera className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-neutral-700 mb-2">
                  No events found
                </h3>
                <p className="text-neutral-500 mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <EventLightbox
        events={filteredEvents}
        index={openIndex}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}
