import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section 
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1920&h=1080&fit=crop')`,
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-latte-mocha/60 via-latte-mocha/50 to-latte-mocha/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        <div className="space-y-6 md:space-y-8">
          <span 
            className="inline-block text-latte-gold font-body text-sm md:text-base uppercase tracking-[0.3em] font-medium"
            data-testid="hero-tagline-small"
          >
            Premium Hair Care Collection
          </span>
          
          <h1 
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-latte-offwhite leading-tight"
            data-testid="hero-title"
          >
            BrownBeauty
          </h1>
          
          <p 
            className="font-body text-lg md:text-xl text-latte-offwhite/90 max-w-2xl mx-auto leading-relaxed"
            data-testid="hero-description"
          >
            Luxury Hair Care for Natural Beauty. Transform your hair with our 
            collection of premium, naturally-inspired treatments crafted for 
            beautiful, healthy hair.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToProducts}
              className="bg-latte-gold text-latte-mocha font-semibold px-8 py-6 text-base transition-all duration-300 hover:bg-latte-offwhite"
              data-testid="button-shop-now"
            >
              Shop Collection
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToProducts}
              className="border-latte-offwhite/40 text-latte-offwhite bg-latte-offwhite/10 backdrop-blur-sm px-8 py-6 text-base transition-all duration-300 hover:bg-latte-offwhite/20 hover:border-latte-offwhite/60"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      <button
        onClick={scrollToProducts}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-latte-offwhite/70 hover:text-latte-gold transition-colors duration-300 animate-bounce"
        aria-label="Scroll to products"
        data-testid="button-scroll-down"
      >
        <ArrowDown className="h-8 w-8" />
      </button>
    </section>
  );
}
