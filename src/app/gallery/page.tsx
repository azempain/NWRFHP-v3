import { EventBrowser } from "@/components/gallery/event-browser";
import { FeaturedHighlights } from "@/components/gallery/featured-highlights";
import { GalleryCta } from "@/components/gallery/gallery-cta";
import { ImpactStats } from "@/components/gallery/impact-stats";
import { RecentActivities } from "@/components/gallery/recent-activities";
import { StaffDirectory } from "@/components/gallery/staff-directory";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";
import { Camera, Users } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff Gallery | NWRFHP",
  description:
    "Meet the staff of the North West Regional Fund for Health Promotion and see photos from our programs, outreach, and events.",
};

export default function StaffGalleryPage() {
  return (
    <div className="min-h-screen bg-neutral-50 overflow-x-hidden">
      <PageHero
        badge={{ icon: Camera, text: "Staff Gallery" }}
        title="Meet Our"
        titleHighlight="Dedicated Staff"
        description="Get to know the people promoting health and wellness across the North West Region of Cameroon, and explore moments from our programs, outreach, and events."
        backgroundImage="/images/096A0583.jpg"
        overlay="gradient"
      >
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" variant="white" asChild>
            <a href="#staff">
              <Users className="mr-2 h-5 w-5" />
              Our Staff
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline-accent"
            className="border-white/30 bg-white/5 text-white hover:bg-accent-500 hover:text-white hover:border-accent-500"
            asChild
          >
            <a href="#activities">Activities & Events</a>
          </Button>
        </div>
      </PageHero>

      <StaffDirectory />
      <FeaturedHighlights />
      <RecentActivities />
      <ImpactStats />
      <EventBrowser />
      <GalleryCta />
    </div>
  );
}
