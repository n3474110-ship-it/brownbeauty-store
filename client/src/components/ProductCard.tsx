import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShoppingBag, Check } from "lucide-react";
import { Link } from "wouter";
import type { Product } from "../../../shared/schema"; // Fixed import path
import { useCart } from "@/lib/cartContext";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, items } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const isInCart = items.some((item) => item.product.id === product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating to product page
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Card className="group overflow-visible bg-white border-0 rounded-lg shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/product/${product.id}`} className="block">
        <div className="aspect-square overflow-hidden rounded-t-lg cursor-pointer bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="p-5 md:p-6 space-y-4">
        <div className="space-y-2">
          <span className="text-[#D4A373] text-xs font-medium uppercase tracking-wider">
            {product.category}
          </span>

          <Link href={`/product/${product.id}`}>
            <h3 className="font-serif text-lg md:text-xl font-semibold text-[#4A3B32] leading-tight line-clamp-2 hover:text-[#D4A373] transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>

          <p className="font-sans text-sm text-gray-500 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2">
          {/* UPDATED TO RUPEE SYMBOL */}
          <span className="font-serif text-xl md:text-2xl font-semibold text-[#4A3B32]">
            ₹{product.price.toLocaleString()}
          </span>

          <Button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`transition-all duration-300 ${
              isAdding || isInCart
                ? "bg-[#D4A373] text-[#4A3B32]"
                : "bg-[#4A3B32] text-white hover:bg-[#D4A373] hover:text-[#4A3B32]"
            }`}
          >
            {isAdding ? (
              <>
                <Check className="h-4 w-4 mr-2" /> Added
              </>
            ) : isInCart ? (
              <>
                <Check className="h-4 w-4 mr-2" /> In Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4 mr-2" /> Add
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}