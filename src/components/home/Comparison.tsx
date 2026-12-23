import { Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";

const Comparison = () => {
  const comparisonData = [
    {
      feature: "Agent Commission",
      us: { value: "We don't charge one", positive: true },
      agent: { value: "Set in your listing agreement", positive: false },
    },
    {
      feature: "Property Repairs",
      us: { value: "As-is", positive: true },
      agent: { value: "Buyers often ask for them", positive: false },
    },
    {
      feature: "Open Houses",
      us: { value: "None. We visit the house", positive: true },
      agent: { value: "Often part of listing", positive: false },
    },
    {
      feature: "Time to Close",
      us: { value: "As few as two weeks, depending on title work", positive: true },
      agent: { value: "Depends on the market and the buyer", positive: false },
    },
    {
      feature: "Closing Date",
      us: { value: "We agree on a date with you", positive: true },
      agent: { value: "Depends on the buyer and lender", positive: false },
    },
  ];

  return (
    <section className="py-10 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="mb-4">
            Why Choose Us?
          </h2>
          <p className="text-xl text-muted-foreground">
            How selling to us compares with listing your house
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card
            className="overflow-hidden"
            role="table"
            aria-label="Selling to us vs listing with an agent"
          >
            <div className="hidden md:grid md:grid-cols-3 bg-primary text-primary-foreground" role="row">
              <div className="p-6" role="columnheader">
                <p className="text-xl font-semibold">Feature</p>
              </div>
              <div className="p-6 bg-secondary text-secondary-foreground" role="columnheader">
                <p className="text-xl font-semibold">Selling to Us</p>
                <p className="text-sm opacity-90">Simple, sold as-is</p>
              </div>
              <div className="p-6" role="columnheader">
                <p className="text-xl font-semibold">Traditional Agent</p>
                <p className="text-sm opacity-90">Standard market listing</p>
              </div>
            </div>

            {comparisonData.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-2 md:grid-cols-3 ${
                  index % 2 === 0 ? "bg-background" : "bg-muted"
                }`}
                role="row"
              >
                <div className="col-span-2 md:col-span-1 px-4 pt-4 pb-1 md:p-6 font-semibold md:font-medium text-foreground md:border-r border-border" role="rowheader">
                  {item.feature}
                </div>
                <div className="px-4 pb-4 pt-1 md:p-6 border-b md:border-b-0 border-r border-border md:bg-accent/30" role="cell">
                  <p className="md:hidden text-xs font-semibold text-muted-foreground mb-1">Selling to us</p>
                  <div className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="font-semibold text-foreground">{item.us.value}</span>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-1 md:p-6 border-b md:border-b-0 border-border" role="cell">
                  <p className="md:hidden text-xs font-semibold text-muted-foreground mb-1">Traditional agent</p>
                  <div className="flex items-start gap-2">
                    <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-muted-foreground">{item.agent.value}</span>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
