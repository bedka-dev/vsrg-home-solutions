import { ReactNode } from "react";
import Layout from "./Layout";

export interface LegalSection {
  heading: string;
  body: ReactNode;
}

interface LegalPageProps {
  title: string;
  updated: string;
  sections: LegalSection[];
}

/** Shared layout for the plain-text pages: privacy notice and terms of use. */
const LegalPage = ({ title, updated, sections }: LegalPageProps) => (
  <Layout>
    <article className="container mx-auto max-w-3xl px-4 pt-28 pb-16 lg:pt-44">
      <h1 className="mb-2 text-4xl font-bold text-primary">{title}</h1>
      <p className="mb-10 text-muted-foreground">Last updated {updated}</p>
      {sections.map(({ heading, body }) => (
        <section key={heading} className="mb-8">
          <h2 className="mb-2 text-xl font-bold text-primary md:text-2xl">{heading}</h2>
          <div className="space-y-3 text-foreground leading-relaxed [&_a]:underline">{body}</div>
        </section>
      ))}
    </article>
  </Layout>
);

export default LegalPage;
