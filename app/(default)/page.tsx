import Cta from "@/components/cta";
import FeaturesGoals from "@/components/features-goals";
import FeaturesHome from "@/components/features-home";
import FeaturesSkills from "@/components/features-skills";
import FeaturesTools from "@/components/features-tools";
import HeroHome from "@/components/hero-home";

export default function Home() {
  return (
    <>
      <HeroHome />
      <FeaturesHome />
      <FeaturesSkills />
      <FeaturesGoals />
      <FeaturesTools />
      <Cta />
    </>
  );
}
