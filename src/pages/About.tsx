import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";
import AboutHero from "@/components/about/AboutHero";
import CoreValues from "@/components/about/CoreValues";
import Commitment from "@/components/about/Commitment";
import AboutCTA from "@/components/about/AboutCTA";

const About = () => {
  usePageMeta({
    title: "Our Family and How We Work | Victory Springs Realty Group",
    description:
      "Victory Springs Realty Group is a new, family-run home buying company serving Dallas-Fort Worth homeowners.",
  });
  return (
    <Layout>
      <AboutHero />
      <CoreValues />
      <Commitment />
      <AboutCTA />
    </Layout>
  );
};

export default About;
