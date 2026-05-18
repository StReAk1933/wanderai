import { AiTripPlanner } from "@/components/sections/ai-trip-planner";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { PricingTeaser } from "@/components/sections/pricing-teaser";

export default function Home() {
  return (
    <>
      <Hero />
      <AiTripPlanner />
      <HowItWorks />
      <PricingTeaser />
    </>
  );
}
