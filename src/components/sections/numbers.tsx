import { StatStrip } from "@/components/shared/stat-strip";
import { siteConfig } from "@/config/site";
import { PartnersSection } from "./partners";

const numbers = [
  { value: `${siteConfig.stats.communityPharmacies}`, label: "community pharmacies" },
  { value: `${siteConfig.stats.populationServed}M`, label: "people served" },
  { value: `${siteConfig.stats.healthDistricts}`, label: "health districts" },
  { value: `${siteConfig.stats.yearsOfService}`, label: `years, since ${siteConfig.foundedYear}` },
];

export function NumbersSection() {
  return (
    <>
      <StatStrip label="NWRFHP in numbers" stats={numbers} />
      <PartnersSection />
    </>
  );
}
