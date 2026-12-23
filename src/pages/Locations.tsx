import { CheckCircle2, MapPin } from "lucide-react";
import Layout from "@/components/common/Layout";
import CTAButtons from "@/components/common/CTAButtons";
import { usePageMeta } from "@/hooks/use-page-meta";

const stats = [
  { value: "As-Is", label: "No Repairs" },
  { value: "48hr", label: "Call Back" },
  { value: "$0", label: "Agent Commission" },
];

const reasons = [
  "You inherited a house you can't manage",
  "The house needs major repairs",
  "You're relocating or downsizing",
  "You're going through a divorce",
  "You're behind on mortgage payments",
  "You're tired of being a landlord",
];

const Locations = () => {
  usePageMeta({
    title: "We Buy Houses in Texas | Victory Springs",
    description:
      "Victory Springs Realty Group buys houses as-is across Texas. Tell us where yours is, and we'll call you within 48 hours.",
  });

  return (
    <Layout>
      <section className="bg-background pt-28 pb-16 lg:pt-44">
        <div className="container mx-auto grid max-w-5xl items-center gap-12 px-4 lg:grid-cols-2">
          <div>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-semibold text-primary">
              <MapPin className="h-4 w-4 text-trust-blue" aria-hidden="true" />
              Serving Texas
            </p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-primary md:text-5xl">
              We Buy Houses Across <span className="text-trust-blue">Texas</span>
            </h1>
            <p className="mb-8 text-xl leading-relaxed text-muted-foreground">
              City, suburb or small town, tell us where your house is and what's going on. We'll
              talk it through and tell you if we can make an offer.
            </p>
            <dl className="grid grid-cols-3 gap-4 md:gap-6">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end text-center">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="text-2xl font-bold text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl bg-card p-6 shadow-medium md:p-8">
            <h2 className="mb-5 text-2xl font-bold text-primary">Common Reasons to Sell</h2>
            <ul className="space-y-4">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-foreground">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-trust-blue" aria-hidden="true" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="mb-6 text-primary-foreground">Your Home. Your Story. Your Terms.</h2>
          <p className="mb-10 text-xl text-primary-foreground/80">
            Whatever brought you here, we're ready to listen. Ask for a cash offer with no pressure,
            no judgment and no obligation.
          </p>
          <CTAButtons variant="dark" />
        </div>
      </section>
    </Layout>
  );
};

export default Locations;
