import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useGoToContact } from "@/hooks/use-go-to-contact";
import heroImage from "@/assets/hero-dfw.webp";

const Hero = () => {
  const goToContact = useGoToContact();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.6 + index * 0.1,
        ease: "easeOut",
      },
    }),
    hover: {
      y: -5,
      transition: {
        duration: 0.3,
      },
    },
  };

  const benefits = [
    { title: "No Agent Commission", description: "We don't charge you one" },
    { title: "Houses in Any Condition", description: "We buy as-is" },
    { title: "Close in as Few as Two Weeks", description: "Depends on title work" },
    { title: "Family Run", description: "Serving Dallas-Fort Worth" },
  ];

  return (
    <section id="home" className="relative bg-hero-gradient text-primary-foreground overflow-hidden min-h-screen flex items-center pt-24 pb-16 lg:pt-32">
      {/* Background image (decorative) */}
      <img
        src={heroImage}
        alt=""
        width={1920}
        height={1067}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay for Text Readability */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Heading */}
          <motion.h1 
            className="text-4xl md:text-6xl text-primary-foreground font-bold mb-6 leading-tight"
            variants={itemVariants}
          >
            Sell Your DFW Home As-Is
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            className="text-xl md:text-2xl mb-8 md:mb-12 text-primary-foreground/90 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Victory Springs Realty Group is a family-run company that buys houses as-is across
            Dallas-Fort Worth. Tell us about yours and we'll call you within 48 hours.
          </motion.p>
          
          {/* Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-10 md:mb-16"
            variants={itemVariants}
          >
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
            >
              <Button 
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold text-lg px-8 py-6 w-full sm:w-auto"
                onClick={goToContact}
              >
                Request a Cash Offer
              </Button>
            </motion.div>
            
            <motion.div
              variants={buttonVariants}
              whileHover="hover"
            >
              <Button 
                size="lg"
                variant="outline"
                className="bg-background/10 text-primary-foreground border-primary-foreground/30 hover:bg-background/20 font-semibold text-lg px-8 py-6 w-full sm:w-auto"
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
              >
                See How It Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Key Benefits Grid */}
          <motion.ul 
            className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-5xl mx-auto list-none"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {benefits.map((benefit, index) => (
              <motion.li 
                key={index}
                className="bg-background/10 backdrop-blur rounded-lg p-4 md:p-6 border border-primary-foreground/20 hover:bg-background/20 transition-colors"
                variants={cardVariants}
                custom={index}
                whileHover="hover"
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <CheckCircle2 className="h-8 w-8 md:h-10 md:w-10 mb-3 text-secondary mx-auto" aria-hidden="true" />
                </motion.div>
                <p className="font-semibold md:text-lg mb-2">{benefit.title}</p>
                <p className="text-sm text-primary-foreground/80">{benefit.description}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
