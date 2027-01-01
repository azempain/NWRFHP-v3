"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { recentActivities } from "@/data/gallery";
import { useInView } from "@/hooks/use-in-view";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export function RecentActivities() {
  const { ref: activitiesLeftRef, isInView: activitiesLeftInView } = useInView();
  const { ref: activitiesRightRef, isInView: activitiesRightInView } = useInView({ rootMargin: "-50px" });

  return (

    <section className="py-12 lg:py-16 bg-neutral-50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div ref={activitiesLeftRef}>
            <span
              className={`inline-block px-4 py-1.5 mb-4 text-xs font-semibold uppercase tracking-wider text-primary-600 bg-primary-50 rounded-full transition-animate ${activitiesLeftInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
            >
              Recent Activities
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-bold text-neutral-900 mb-6 transition-animate ${activitiesLeftInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '100ms' }}
            >
              What We Have Been{" "}
              <span className="text-gradient">Up To</span>
            </h2>
            <p
              className={`text-lg text-neutral-600 mb-8 leading-relaxed transition-animate ${activitiesLeftInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '200ms' }}
            >
              Our team is constantly engaged in activities that improve healthcare
              delivery across the North West Region. Here are some of our recent
              initiatives.
            </p>

            <div
              className={`transition-animate ${activitiesLeftInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
              style={{ transitionDelay: '300ms' }}
            >
              <Button size="lg" asChild>
                <Link href="/programs">
                  View Our Programs
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          <div
            ref={activitiesRightRef}
            className="space-y-4"
          >
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className={`transition-animate hover:translate-x-2 ${activitiesRightInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="hover:shadow-lg transition-all duration-300 border-neutral-200 bg-white">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary-100 flex items-center justify-center shrink-0">
                        <Calendar className="w-5 h-5 md:w-6 md:h-6 text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-semibold text-neutral-900 text-sm md:text-base truncate">
                            {activity.title}
                          </h3>
                          <Badge variant="secondary" className="bg-neutral-100 text-neutral-600 shrink-0 text-xs">
                            {activity.date}
                          </Badge>
                        </div>
                        <p className="text-neutral-600 text-xs md:text-sm line-clamp-2">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
