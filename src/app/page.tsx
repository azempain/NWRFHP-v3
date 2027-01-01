import {
  HeroSection,
  HowItWorksSection,
  NewsSection,
  NumbersSection,
  OurWorkSection,
  VisitUsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <OurWorkSection />
      <NumbersSection />
      <NewsSection />
      <VisitUsSection />
    </>
  );
}
