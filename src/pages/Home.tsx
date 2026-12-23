import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import HowItWorks from "@/components/home/HowItWorks";
import Comparison from "@/components/home/Comparison";
import AddressCTA from "@/components/common/AddressCTA";

const Home = () => {
  usePageMeta({
    title: "Sell Your House As-Is in Dallas-Fort Worth | Victory Springs",
    description:
      "Sell your Dallas-Fort Worth house as-is to a family-run company. No agent commission, no repairs. We'll call you within 48 hours.",
  });
  return (
    <Layout transparentHeader>
      <Hero />
      <About />
      <HowItWorks />
      <Comparison />

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="mb-4">Request a Cash Offer</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enter your property address to start. Add your name and phone number on the next page,
              and we'll call within 48 hours to set up a visit.
            </p>
          </div>
          <AddressCTA />
        </div>
      </section>
    </Layout>
  );
};

export default Home;
