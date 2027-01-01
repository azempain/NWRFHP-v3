"use client";

import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
import { ArrowRight, Heart } from "lucide-react";
import Link from "next/link";

export function GalleryCta() {
  const { ref: ctaRef, isInView: ctaInView } = useInView();

  return (

    <section className="py-12 lg:py-16 bg-white">
      <div className="container">
        <div
          ref={ctaRef}
          className={`bg-linear-to-br from-primary-600 to-primary-800 rounded-2xl md:rounded-3xl p-6 sm:p-8 lg:p-12 text-center transition-animate ${ctaInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
            <Heart className="w-4 h-4" />
            Be Part of Our Story
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
            Join Us in Making Healthcare Accessible
          </h2>
          <p className="text-base sm:text-lg text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Whether as a partner, volunteer, or beneficiary - there are many ways to be part
            of our mission to bring quality healthcare to every community in the North West Region.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              size="lg"
              variant="white"
              asChild
            >
              <Link href="/contact">
                Get Involved
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline-accent"
              className="border-white/30 bg-white/5 text-white hover:bg-accent-500 hover:text-white hover:border-accent-500"
              asChild
            >
              <Link href="/health">Learn About UHC</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
