import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Phone, ArrowRight } from "lucide-react";
import { PHONE_NUMBER, PHONE_TEL } from "@/lib/business";
import { cn } from "@/lib/utils";
import { useGoToContact } from "@/hooks/use-go-to-contact";
import { useHideOnScroll } from "@/hooks/use-hide-on-scroll";

interface StickyMobileCTAProps {
  scrollThreshold?: number;
  /** Keeps the bar away, e.g. while the mobile menu is open. */
  suppressed?: boolean;
  className?: string;
}

const StickyMobileCTA = ({
  scrollThreshold = 600,
  suppressed = false,
  className,
}: StickyMobileCTAProps) => {
  const [pastThreshold, setPastThreshold] = useState(false);
  const [contactInView, setContactInView] = useState(false);
  const scrolledDown = useHideOnScroll();
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setPastThreshold(window.scrollY > scrollThreshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrollThreshold]);

  // The bar points to the contact form, so it steps aside while that form is on screen
  useEffect(() => {
    setContactInView(false);
    const contact = document.getElementById("contact");
    if (!contact) return;

    const observer = new IntersectionObserver(([entry]) =>
      setContactInView(entry.isIntersecting)
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, [pathname]);

  const goToContact = useGoToContact();
  const isVisible = pastThreshold && !scrolledDown && !contactInView && !suppressed;

  return (
    <aside
      aria-label="Quick contact"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden pointer-events-none transition-all duration-300 motion-reduce:transition-none",
        // `invisible` also takes the links out of the tab order while the bar is off screen
        isVisible ? "visible translate-y-0" : "invisible translate-y-full",
        className
      )}
    >
      <div className="mx-auto flex max-w-sm gap-1.5 rounded-full border border-white/50 bg-white/60 p-1.5 shadow-lg backdrop-blur-lg backdrop-saturate-150 pointer-events-auto">
        <a
          href={PHONE_TEL}
          aria-label={`Call ${PHONE_NUMBER}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-white/70 text-primary transition-transform active:scale-95"
        >
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={goToContact}
          className="flex h-12 flex-1 items-center justify-center gap-2 px-4 text-base font-semibold rounded-full bg-secondary text-secondary-foreground transition-transform active:scale-95"
        >
          Request a Cash Offer
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};

export default StickyMobileCTA;
