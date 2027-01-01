import { EventBrowser } from "@/components/gallery/event-browser";
import { StaffDirectory } from "@/components/gallery/staff-directory";
import { ContactBand } from "@/components/shared/contact-band";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Staff Gallery | NWRFHP",
  description:
    "Meet the staff of the North West Regional Fund for Health Promotion and see photos from our programs, outreach, and events.",
};

export default function StaffGalleryPage() {
  return (
    <>
      <PageHeader
        title="Staff Gallery"
        description="The people who keep medicines, services and support moving across the North West Region. Select a photo to see it in full."
      >
        <Button asChild variant="outline">
          <a href="#activities">Activities and events</a>
        </Button>
      </PageHeader>
      <StaffDirectory />
      <EventBrowser />
      <ContactBand
        title="Looking for someone?"
        description="Call the office and we will put you through to the right person."
      />
    </>
  );
}
