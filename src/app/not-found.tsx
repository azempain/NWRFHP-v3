import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | NWRFHP",
};

export default function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      description="This page does not exist or has moved. You can find services and prices, or start from the homepage."
    >
      <Button asChild size="lg">
        <Link href="/">Go to the homepage</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/health">Services and prices</Link>
      </Button>
    </PageHeader>
  );
}
