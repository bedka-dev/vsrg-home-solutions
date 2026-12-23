import { ReactNode, useEffect, useRef, useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import StickyMobileCTA from "@/components/common/StickyMobileCTA";

interface LayoutProps {
  children: ReactNode;
  transparentHeader?: boolean; // Pass true for pages with hero images (like Home)
  hideStickyMobileCTA?: boolean;
}

// False until the first page has rendered, so we only move focus on later page changes
let hasNavigated = false;

const Layout = ({ children, transparentHeader = false, hideStickyMobileCTA = false }: LayoutProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Each page mounts its own Layout: tell keyboard and screen reader users that the page changed
  useEffect(() => {
    if (hasNavigated) mainRef.current?.focus({ preventScroll: true });
    hasNavigated = true;
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <Header
        transparent={transparentHeader}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
      {!hideStickyMobileCTA && <StickyMobileCTA suppressed={mobileMenuOpen} />}
    </div>
  );
};

export default Layout;
