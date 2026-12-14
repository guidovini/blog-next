import Cta from "@/components/cta";
import FeaturesGoals from "@/components/features-goals";
import FeaturesHome from "@/components/features-home";
import FeaturesSkills from "@/components/features-skills";
import HeroHome from "@/components/hero-home";

export const metadata = {
  title: "Guido Santillan | Software Engineer living in Berlin | ReactJS, TS, GraphQL",
  description: "Guido Santillan personal page",
};

export default function Home() {
  return (
    <>
      <HeroHome />
      <FeaturesHome />
      <FeaturesSkills />
      <FeaturesGoals />
      <Cta />
    </>
  );
}
