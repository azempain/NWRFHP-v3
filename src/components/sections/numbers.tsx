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
      <section aria-label="NWRFHP in numbers" className="bg-primary-950 text-white">
        <dl className="container grid grid-cols-2 gap-x-6 gap-y-6 py-8 lg:grid-cols-4 lg:py-10">
          {numbers.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end">
              <dt className="text-primary-100">{item.label}</dt>
              <dd className="font-display text-4xl font-bold lg:text-5xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <PartnersSection />
    </>
  );
}
