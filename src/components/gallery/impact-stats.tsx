"use client";

import { siteConfig } from "@/config/site";
import { useInView } from "@/hooks/use-in-view";
import { Sparkles } from "lucide-react";

const stats = [
  { value: `${siteConfig.stats.communityPharmacies}+`, label: "Pharmacies Served" },
  { value: `${siteConfig.stats.populationServed}M`, label: "Population Reached" },
  { value: `${siteConfig.stats.healthDistricts}+`, label: "Health Districts" },
  { value: `${siteConfig.stats.yearsOfService}+`, label: "Years of Service" },
];

export function ImpactStats() {
  const { ref: statsRef, isInView: statsInView } = useInView();
  const { ref: statsGridRef, isInView: statsGridInView } = useInView();

  return (

    <section className="py-12 lg:py-16 bg-linear-to-br from-primary-600 via-primary-700 to-primary-900">
      <div className="container">
        <div
          ref={statsRef}
          className={`text-center mb-10 transition-animate ${statsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Our Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Making a Difference Every Day
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Our daily activities contribute to the overall health and well-being
            of the North West Region.
          </p>
        </div>

        <div
          ref={statsGridRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`bg-white/10 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/20 text-center transition-animate hover:-translate-y-1 hover:scale-[1.02] ${statsGridInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2">{stat.value}</p>
              <p className="text-white/70 text-xs md:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
