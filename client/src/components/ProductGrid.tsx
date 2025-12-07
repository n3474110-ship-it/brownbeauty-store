import { products } from "@shared/schema";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  return (
    <section 
      id="products" 
      className="py-16 md:py-20 lg:py-24 bg-latte-offwhite"
      data-testid="products-section"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span 
            className="inline-block text-latte-gold font-body text-sm uppercase tracking-[0.2em] font-medium mb-4"
            data-testid="products-subtitle"
          >
            Our Collection
          </span>
          <h2 
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-latte-mocha mb-4"
            data-testid="products-title"
          >
            Luxury Hair Care
          </h2>
          <p 
            className="font-body text-base md:text-lg text-latte-mocha/70 max-w-2xl mx-auto"
            data-testid="products-description"
          >
            Discover our curated selection of premium hair care products, 
            designed to nourish, protect, and transform your hair.
          </p>
        </div>
        
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          data-testid="products-grid"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
