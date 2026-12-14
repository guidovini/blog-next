export const metadata = {
  title: "Customers - Simple",
  description: "See how teams of every size use Simple to ship better products, faster.",
};

import Cta from "@/components/cta-alternative";
import WallOfLove from "@/components/wall-of-love";

import Hero from "./hero";

export default function Customers() {
  return (
    <>
      <Hero />
      <WallOfLove />
      <Cta heading="Create your next project with Simple" buttonText="Start Free Trial" buttonLink="#0" />
    </>
  );
}
