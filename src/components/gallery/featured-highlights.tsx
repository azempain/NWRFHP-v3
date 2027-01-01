"use client";

import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { featuredHighlights } from "@/data/gallery";
import { useInView } from "@/hooks/use-in-view";
import Image from "next/image";
import { useEffect, useState } from "react";

export function FeaturedHighlights() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const { ref: featuredRef, isInView: featuredInView } = useInView();
  const { ref: carouselRef, isInView: carouselInView } = useInView();

  useEffect(() => {
    if (!carouselApi) return;

    const interval = setInterval(() => {
      carouselApi.scrollNext();
    }, 5000);

    return () => clearInterval(interval);
  }, [carouselApi]);

  return (

    <section className="py-12 lg:py-16 bg-white">
      <div className="container">
        <div
          ref={featuredRef}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span
            className={`inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 rounded-full transition-animate ${featuredInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
          >
            Featured Stories
          </span>
          <h2
            className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-4 transition-animate ${featuredInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '100ms' }}
          >
            Highlights from{" "}
            <span className="text-gradient">The Fund</span>
          </h2>
          <p
            className={`text-lg text-neutral-600 transition-animate ${featuredInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            style={{ transitionDelay: '200ms' }}
          >
            Capturing the moments and efforts that drive our mission forward.
          </p>
        </div>

        <div
          ref={carouselRef}
          className={`max-w-5xl mx-auto transition-animate ${carouselInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '300ms' }}
        >
          <Carousel
            setApi={setCarouselApi}
            className="w-full rounded-2xl overflow-hidden shadow-xl"
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent>
              {featuredHighlights.map((item, index) => (
                <CarouselItem key={index}>
                  <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[450px]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-neutral-900/90 via-neutral-900/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                      <Badge className="bg-primary-600 text-white border-0 mb-3">
                        {item.category}
                      </Badge>
                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm sm:text-base max-w-2xl line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-white/20 border-white/30 text-white hover:bg-white/30" />
            <CarouselNext className="right-4 bg-white/20 border-white/30 text-white hover:bg-white/30" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
