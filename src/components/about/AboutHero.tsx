import aboutHeroImg from "@/assets/about-us/conversation.webp";

const AboutHero = () => {
  return (
    <section className="py-10 pt-16 md:pt-32 bg-muted">
      <div className="container mx-auto px-4">
        <div className="py-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Left: Text */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              Our Story
            </h1>
            <p className="text-lg text-foreground leading-relaxed mb-4">
              Victory Springs Realty Group began as a simple promise between a father and his daughter — to use their skills and values to create something meaningful for families facing challenges.
            </p>
            <div className="w-16 h-1 bg-secondary"></div>
          </div>

          {/* Right: Image */}
          <figure>
            <img
              src={aboutHeroImg}
              alt="Four people talking on the front porch of a house with a For Sale sign"
              width={1000}
              height={508}
              className="w-full h-auto rounded-xl shadow-lg"
            />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              Illustrative image. The people shown are not our team or customers.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
