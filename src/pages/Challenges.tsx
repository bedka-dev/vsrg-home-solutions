import { motion } from "framer-motion";
import { useState } from "react";
import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";
import CTAButtons from "@/components/common/CTAButtons";
import { situations, SituationCard, SituationCarousel } from "@/components/challenges";

const Challenges = () => {
  usePageMeta({
    title: "Selling a House in a Tough Situation | Victory Springs",
    description:
      "Facing foreclosure, divorce, an inherited house, a move, major repairs or problem tenants? See how we help Texas homeowners sell as-is.",
  });
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // The details sit below the cards, so bring them into view when a card is chosen
  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    document.getElementById("situation-details")?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  return (
    <Layout>
      <div className="bg-background">
        {/* Hero Section */}
        <section className="py-12 pt-28 md:py-20 md:pt-32 bg-gradient-to-br from-muted to-muted/80">
          <div className="container mx-auto px-4 md:mt-12">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
                Life Happens. We're Here to Help.
              </h1>
              <p className="text-xl text-foreground leading-relaxed">
                Whether you're facing foreclosure, going through a divorce, or have inherited a house you can't manage,
                we'll listen first and explain what we can do.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Situation Cards Grid */}
        <section className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {situations.map((situation, index) => (
                <SituationCard
                  key={situation.id}
                  situation={situation}
                  index={index}
                  isSelected={selectedIndex === index}
                  onSelect={() => handleSelect(index)}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* Carousel/Slider Section */}
        <SituationCarousel
          situations={situations}
          selectedIndex={selectedIndex}
          onIndexChange={setSelectedIndex}
        />

        {/* Why We're Different Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6">
                Why Work With Victory Springs?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {[
                  {
                    title: "Flexible Closing",
                    description: "We'll agree on a date with you, as soon as two weeks depending on title work",
                  },
                  {
                    title: "Less Hassle",
                    description: "No repairs and no open houses. We visit the house before we make an offer.",
                  },
                  {
                    title: "No-Obligation Offers",
                    description: "Take your time, ask questions, and say no if it isn't right for you",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-lg p-6 shadow-medium"
                  >
                    <h3 className="text-xl font-bold text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-foreground">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6">
                Tell Us What's Going On
              </h2>
              <p className="text-lg text-foreground mb-12">
                Call or send the form. We'll listen, answer your questions, and explain what we can do.
                No obligation.
              </p>

              <CTAButtons variant="light" />
            </motion.div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Challenges;
