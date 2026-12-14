export const metadata = {
  title: "Support - Simple",
  description: "Browse help articles or get in touch with the Simple support team.",
};

import Cta from "@/components/cta-alternative";
import Faqs from "@/components/faqs-02";

import Hero from "./hero";

export default function Support() {
  return (
    <>
      <Hero />
      <Faqs />
      <Cta
        className="overflow-hidden"
        heading="Cannot find what you're looking for?"
        buttonText="Contact Us"
        buttonLink="#0"
      />
    </>
  );
}
