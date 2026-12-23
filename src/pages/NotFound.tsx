import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import PrimaryCTA from "@/components/common/PrimaryCTA";
import Layout from "@/components/common/Layout";
import { usePageMeta } from "@/hooks/use-page-meta";

const NotFound = () => {
  usePageMeta({
    title: "Page Not Found | Victory Springs Realty Group",
    description:
      "This page doesn't exist. Head back to the Victory Springs Realty Group home page.",
    noindex: true,
  });
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="flex min-h-[60vh] items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">We can't find that page.</p>
          <Link to="/" className="inline-block py-2 text-primary underline">
            Go to the home page
          </Link>
          <div className="mt-4">
            <PrimaryCTA />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
