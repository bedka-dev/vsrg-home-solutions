import { useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";
import ContactForm from "@/components/common/ContactForm";
import {
  parseAddressString,
  PhoneCard,
  ContactInfoCard,
  ServiceAreaMap,
  ServiceAreasBadge,
  WhatHappensNext,
  BottomCTA,
} from "@/components/contact";

const Contact = () => {
  usePageMeta({
    title: "Request a Cash Offer | Victory Springs Realty Group",
    description:
      "Tell us about your DFW property and we'll call you within 48 hours, or call us at (972) 211-0909.",
  });
  const [searchParams] = useSearchParams();
  const formRef = useRef<HTMLDivElement>(null);

  // Get address from URL params and parse it
  // (searchParams already decodes the value; decoding twice throws on a literal "%")
  const decodedAddress = searchParams.get("address") ?? "";
  const parsedAddress = parseAddressString(decodedAddress);

  // Scroll to form if address is provided
  useEffect(() => {
    if (decodedAddress && formRef.current) {
      // Small delay to ensure page is rendered
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 500);
    }
  }, [decodedAddress]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Layout hideStickyMobileCTA>
      <div className="bg-background">
        {/* Hero Section */}
        <section className="pb-4 pt-24 md:py-20 md:pt-32 bg-gradient-to-br from-muted to-background">
          <div className="container mx-auto px-4 md:mt-12">
            <motion.div
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
                Request a Cash Offer
              </h1>
              <p className="text-xl text-muted-foreground">
                Fill out the form and we'll call you within 48 hours to talk about your house and set up
                a visit. No repairs and no obligation.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content - Two Column Layout */}
        <section className="py-6 md:py-16 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Left Column - Company Info */}
              <motion.div className="lg:col-span-2 space-y-6" variants={itemVariants}>
                <PhoneCard />
                <ContactInfoCard />
                <ServiceAreaMap />
                <ServiceAreasBadge />
              </motion.div>

              {/* Right Column - Contact Form (first on mobile) */}
              <motion.div className="order-first lg:order-none lg:col-span-3" variants={itemVariants} ref={formRef}>
                <ContactForm
                  title=""
                  subtitle=""
                  showCard={true}
                  initialAddress={parsedAddress.streetAddress}
                  initialCity={parsedAddress.city}
                  initialState={parsedAddress.state}
                  initialZip={parsedAddress.zip}
                  source={decodedAddress ? "home-cta" : "contact-page"}
                />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* What Happens Next Section */}
        <WhatHappensNext />

        {/* Bottom CTA */}
        <BottomCTA />
      </div>
    </Layout>
  );
};

export default Contact;
