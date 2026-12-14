export const metadata = {
  title: "Apps - Simple",
  description: "Connect your favorite tools with Simple using our growing library of apps.",
};

import AppList from "@/components/app-list";
import Cta from "@/components/cta-alternative";

import Hero from "./hero";

export default function Apps() {
  return (
    <>
      <Hero />
      <AppList />
      <Cta heading="Create your next project with Simple" buttonText="Start Free Trial" buttonLink="#0" />
    </>
  );
}
