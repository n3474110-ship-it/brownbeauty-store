import { ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cartContext";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export function Header() {
  const { itemCount, setIsCartOpen } = useCart();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#products", label: "Products" },
    { href: "/checkout", label: "Checkout" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-latte-offwhite/95 backdrop-blur-md border-b border-latte-beige">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <span 
              className="font-display text-2xl md:text-3xl font-semibold text-latte-mocha tracking-tight"
              data-testid="brand-logo"
            >
              BrownBeauty
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-body text-sm font-medium transition-colors duration-300 ${
                  location === link.href
                    ? "text-latte-gold"
                    : "text-latte-mocha/80 hover:text-latte-gold"
                }`}
                data-testid={`nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(true)}
              className="relative"
              data-testid="button-cart"
            >
              <ShoppingBag className="h-5 w-5 text-latte-mocha" />
              {itemCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 bg-latte-gold text-latte-mocha text-xs font-semibold h-5 w-5 rounded-full flex items-center justify-center"
                  data-testid="cart-count"
                >
                  {itemCount}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-latte-mocha" />
              ) : (
                <Menu className="h-5 w-5 text-latte-mocha" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-latte-beige">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-body text-base font-medium py-2 transition-colors duration-300 ${
                    location === link.href
                      ? "text-latte-gold"
                      : "text-latte-mocha/80 hover:text-latte-gold"
                  }`}
                  data-testid={`mobile-nav-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
