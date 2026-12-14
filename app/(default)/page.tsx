export const metadata = {
  title: "Simple - Next.js Template by Cruip",
  description: "Simple is a modern, multipurpose landing page template for SaaS and product teams.",
};

import BusinessCategories from "@/components/business-categories";
import Cta from "@/components/cta";
import Features from "@/components/features-home";
import FeaturesPlanet from "@/components/features-planet";
import Hero from "@/components/hero-home";
import LargeTestimonial from "@/components/large-testimonial";
import TestimonialsCarousel from "@/components/testimonials-carousel";

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessCategories />
      <LargeTestimonial />
      <FeaturesPlanet />
      <Features />
      <TestimonialsCarousel />
      <Cta />
    </>
  );
}
