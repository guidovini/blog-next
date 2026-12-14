export const metadata = {
  title: "Pricing - Simple",
  description: "Simple, transparent pricing that scales with your team.",
};

import ComparePlans from "@/components/compare-plans";
import Cta from "@/components/cta-alternative";
import Faqs from "@/components/faqs";
import PricingTables from "@/components/pricing-tables";
import TestimonialsGrid from "@/components/testimonials-grid";

export default function Pricing() {
  return (
    <>
      <PricingTables />
      <ComparePlans />
      <TestimonialsGrid />
      <Faqs />
      <Cta
        className="overflow-hidden"
        heading="Create your next project with Simple"
        buttonText="Start Free Trial"
        buttonLink="#0"
      />
    </>
  );
}
