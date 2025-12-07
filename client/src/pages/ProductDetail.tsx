import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ShoppingBag, Check, Star, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart } from "@/lib/cartContext";
import { Footer } from "@/components/Footer";
import type { Product, Review } from "@shared/schema";
import { reviews } from "@shared/schema";
import { useState } from "react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating
              ? "fill-latte-gold text-latte-gold"
              : "fill-none text-latte-mocha/30"
          }`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <Card className="p-4 md:p-6 bg-latte-offwhite border border-latte-beige">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <p className="font-display font-semibold text-latte-mocha" data-testid={`review-name-${review.id}`}>
            {review.customerName}
          </p>
          <p className="text-xs text-latte-mocha/50 font-body">
            {new Date(review.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <StarRating rating={review.rating} />
      </div>
      <p className="font-body text-sm text-latte-mocha/80 leading-relaxed" data-testid={`review-comment-${review.id}`}>
        {review.comment}
      </p>
    </Card>
  );
}

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const productId = params?.id;
  const { addToCart, items } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading, error } = useQuery<Product>({
    queryKey: ["/api/products", productId],
    enabled: !!productId,
  });

  const productReviews = reviews.filter((r) => r.productId === productId);
  const averageRating =
    productReviews.length > 0
      ? productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length
      : 0;

  const isInCart = items.some((item) => item.product.id === productId);

  const handleAddToCart = () => {
    if (!product) return;
    setIsAdding(true);
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setTimeout(() => setIsAdding(false), 1000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-latte-offwhite flex flex-col">
        <div className="flex-1 py-8 md:py-12">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <Skeleton className="h-6 w-40 mb-8" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <Skeleton className="aspect-square rounded-lg" />
              <div className="space-y-6">
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-latte-offwhite flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="max-w-md space-y-6">
            <h1 className="font-display text-3xl font-bold text-latte-mocha" data-testid="product-not-found-title">
              Product Not Found
            </h1>
            <p className="font-body text-latte-mocha/70">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/">
              <Button
                className="bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha"
                data-testid="button-back-to-shop"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Shop
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-latte-offwhite flex flex-col">
      <div className="flex-1 py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-latte-mocha/70 hover:text-latte-gold transition-colors duration-300 mb-8"
            data-testid="link-back-to-shop"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="font-body text-sm">Back to Products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="aspect-square overflow-hidden rounded-lg bg-latte-beige">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="product-detail-image"
              />
            </div>

            <div className="space-y-6">
              <div>
                <span
                  className="text-latte-gold text-sm font-medium uppercase tracking-wider"
                  data-testid="product-detail-category"
                >
                  {product.category}
                </span>
                <h1
                  className="font-display text-3xl md:text-4xl font-bold text-latte-mocha mt-2"
                  data-testid="product-detail-name"
                >
                  {product.name}
                </h1>
              </div>

              {productReviews.length > 0 && (
                <div className="flex items-center gap-3">
                  <StarRating rating={Math.round(averageRating)} />
                  <span className="font-body text-sm text-latte-mocha/70" data-testid="product-rating-count">
                    {averageRating.toFixed(1)} ({productReviews.length} reviews)
                  </span>
                </div>
              )}

              <p
                className="font-body text-lg text-latte-mocha/80 leading-relaxed"
                data-testid="product-detail-description"
              >
                {product.description}
              </p>

              <div
                className="font-display text-3xl font-bold text-latte-gold"
                data-testid="product-detail-price"
              >
                ${product.price.toFixed(2)}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-latte-beige rounded-md">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 text-latte-mocha hover:bg-latte-beige transition-colors"
                    data-testid="button-quantity-decrease"
                  >
                    -
                  </button>
                  <span
                    className="px-4 py-2 font-body text-latte-mocha min-w-[3rem] text-center"
                    data-testid="product-quantity"
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 text-latte-mocha hover:bg-latte-beige transition-colors"
                    data-testid="button-quantity-increase"
                  >
                    +
                  </button>
                </div>

                <Button
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  size="lg"
                  className={`flex-1 min-w-[200px] py-6 text-base font-semibold transition-all duration-300 ${
                    isAdding || isInCart
                      ? "bg-latte-gold text-latte-mocha"
                      : "bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha"
                  }`}
                  data-testid="button-add-to-cart"
                >
                  {isAdding ? (
                    <>
                      <Check className="h-5 w-5 mr-2" />
                      Added to Cart
                    </>
                  ) : isInCart ? (
                    <>
                      <Check className="h-5 w-5 mr-2" />
                      Add More
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>

              <Separator className="bg-latte-beige my-6" />

              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="space-y-2">
                  <Truck className="h-6 w-6 text-latte-gold mx-auto" />
                  <p className="font-body text-xs text-latte-mocha/70">Free Shipping $50+</p>
                </div>
                <div className="space-y-2">
                  <Shield className="h-6 w-6 text-latte-gold mx-auto" />
                  <p className="font-body text-xs text-latte-mocha/70">Premium Quality</p>
                </div>
                <div className="space-y-2">
                  <RotateCcw className="h-6 w-6 text-latte-gold mx-auto" />
                  <p className="font-body text-xs text-latte-mocha/70">30-Day Returns</p>
                </div>
              </div>
            </div>
          </div>

          {productReviews.length > 0 && (
            <div className="mt-16">
              <h2
                className="font-display text-2xl font-bold text-latte-mocha mb-8"
                data-testid="reviews-section-title"
              >
                Customer Reviews ({productReviews.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {productReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
