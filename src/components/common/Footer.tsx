import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { PHONE_NUMBER, PHONE_TEL, EMAIL } from "@/lib/business";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-12 pb-24 lg:pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-8">
          <div>
            <h2 className="sr-only">Victory Springs Realty Group</h2>
            <Logo variant="light" className="h-14 mb-4" />
            <p className="text-primary-foreground/80">
              A family-run company buying houses as-is across Dallas-Fort Worth.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-1 md:space-y-3">
              <a 
                href={PHONE_TEL} 
                className="flex items-center gap-2 py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{PHONE_NUMBER}</span>
              </a>
              <a 
                href={`mailto:${EMAIL}`} 
                className="flex items-center gap-2 py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{EMAIL}</span>
              </a>
              <div className="flex items-start gap-2 text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0" aria-hidden="true" />
                <span>Serving Dallas-Fort Worth, Texas</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <nav aria-label="Footer" className="md:space-y-2">
              <Link to="/" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                Home
              </Link>
              <Link to="/about" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                About Us
              </Link>
              <Link to="/challenges" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                Challenges
              </Link>
              <Link to="/how-it-works" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                How It Works
              </Link>
              <Link to="/locations" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                Locations
              </Link>
              <Link to="/contact" className="block py-1.5 md:py-0 text-primary-foreground/80 hover:text-secondary transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="mx-auto mb-6 max-w-3xl text-sm text-primary-foreground/70">
            We buy houses, and we may assign our interest in a purchase contract to another buyer
            before closing. We are not acting as your real estate agent. Sending a form does not
            create an agreement or guarantee an offer. Nothing on this site is legal, tax or
            financial advice. Some images are illustrative and do not show our team or customers.
          </p>
          <nav aria-label="Legal" className="mb-4 flex justify-center gap-6 text-sm">
            <Link to="/privacy" className="py-1.5 text-primary-foreground/80 underline hover:text-secondary transition-colors">
              Privacy Notice
            </Link>
            <Link to="/terms" className="py-1.5 text-primary-foreground/80 underline hover:text-secondary transition-colors">
              Terms of Use
            </Link>
          </nav>
          <p className="text-primary-foreground/60">
            © {new Date().getFullYear()} Victory Springs Realty Group. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
