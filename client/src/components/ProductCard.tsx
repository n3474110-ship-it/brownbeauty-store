import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingBag, Check } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "@shared/schema";
import { useCart } from "@/lib/cartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  
  const isInCart = items.some((item) => item.product.id === product.id);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Card 
      className="group overflow-visible bg-latte-beige border-0 rounded-lg shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="aspect-square overflow-hidden rounded-t-lg cursor-pointer">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            data-testid={`img-product-${product.id}`}
          />
        </div>
      </Link>
      
      <div className="p-5 md:p-6 space-y-4">
        <div className="space-y-2">
          <span 
            className="text-latte-gold text-xs font-medium uppercase tracking-wider"
            data-testid={`text-category-${product.id}`}
          >
            {product.category}
          </span>
          
          <Link href={`/product/${product.id}`}>
            <h3 
              className="font-display text-lg md:text-xl font-semibold text-latte-mocha leading-tight line-clamp-2 hover:text-latte-gold transition-colors cursor-pointer"
              data-testid={`text-name-${product.id}`}
            >
              {product.name}
            </h3>
          </Link>
          
          <p 
            className="font-body text-sm text-latte-mocha/70 line-clamp-2"
            data-testid={`text-description-${product.id}`}
          >
            {product.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between gap-3 pt-2">
          <span 
            className="font-display text-xl md:text-2xl font-semibold text-latte-gold"
            data-testid={`text-price-${product.id}`}
          >
            ${product.price.toFixed(2)}
          </span>
          
          <Button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`transition-all duration-300 ${
              isAdding || isInCart
                ? "bg-latte-gold text-latte-mocha"
                : "bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha"
            }`}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            {isAdding ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                Added
              </>
            ) : isInCart ? (
              <>
                <Check className="h-4 w-4 mr-2" />
                In Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
