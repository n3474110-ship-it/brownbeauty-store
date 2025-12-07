import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer 
      className="bg-latte-mocha text-latte-offwhite py-12 md:py-16"
      data-testid="footer"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          <div className="space-y-4">
            <h3 
              className="font-display text-2xl font-semibold text-latte-gold"
              data-testid="footer-brand"
            >
              BrownBeauty
            </h3>
            <p className="font-body text-sm text-latte-offwhite/70 leading-relaxed max-w-xs">
              Luxury hair care crafted with premium ingredients for 
              naturally beautiful, healthy hair.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-latte-gold">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-2">
              {["Home", "Products", "About Us", "Contact"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="font-body text-sm text-latte-offwhite/70 hover:text-latte-gold transition-colors duration-300"
                  data-testid={`footer-link-${link.toLowerCase().replace(" ", "-")}`}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-lg font-semibold text-latte-gold">
              Contact Us
            </h4>
            <div className="space-y-3">
              <a 
                href="mailto:support@brownbeauty.com"
                className="flex items-center gap-3 font-body text-sm text-latte-offwhite/70 hover:text-latte-gold transition-colors duration-300"
                data-testid="footer-email"
              >
                <Mail className="h-4 w-4 text-latte-gold" />
                support@brownbeauty.com
              </a>
              <div 
                className="flex items-center gap-3 font-body text-sm text-latte-offwhite/70"
                data-testid="footer-phone"
              >
                <Phone className="h-4 w-4 text-latte-gold" />
                +1 (555) 123-4567
              </div>
              <div 
                className="flex items-center gap-3 font-body text-sm text-latte-offwhite/70"
                data-testid="footer-address"
              >
                <MapPin className="h-4 w-4 text-latte-gold" />
                123 Beauty Lane, LA 90210
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-latte-offwhite/10 text-center">
          <p 
            className="font-body text-xs text-latte-offwhite/50"
            data-testid="footer-copyright"
          >
            &copy; {new Date().getFullYear()} BrownBeauty. All rights reserved. 
            Luxury Hair Care for Natural Beauty.
          </p>
        </div>
      </div>
    </footer>
  );
}
