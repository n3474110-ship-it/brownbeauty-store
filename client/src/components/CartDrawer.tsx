import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cartContext";
import { Link } from "wouter";
import { ScrollArea } from "@/components/ui/scroll-area";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    getSubtotal,
    itemCount,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-latte-mocha/40 backdrop-blur-sm z-50 transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
        data-testid="cart-overlay"
      />

      <div
        className="fixed right-0 top-0 h-full w-full max-w-md bg-latte-offwhite z-50 shadow-2xl transform transition-transform duration-300 ease-out"
        data-testid="cart-drawer"
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between gap-4 p-5 border-b border-latte-beige">
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5 text-latte-mocha" />
              <h2 
                className="font-display text-xl font-semibold text-latte-mocha"
                data-testid="cart-title"
              >
                Shopping Cart
              </h2>
              <span className="bg-latte-gold text-latte-mocha text-xs font-semibold px-2 py-1 rounded-full">
                {itemCount}
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCartOpen(false)}
              data-testid="button-close-cart"
            >
              <X className="h-5 w-5 text-latte-mocha" />
            </Button>
          </div>

          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <ShoppingBag className="h-16 w-16 text-latte-mocha/30 mb-4" />
              <p 
                className="font-body text-lg text-latte-mocha/70 mb-2"
                data-testid="cart-empty-message"
              >
                Your cart is empty
              </p>
              <p className="font-body text-sm text-latte-mocha/50 mb-6">
                Add some luxury products to get started
              </p>
              <Button
                onClick={() => setIsCartOpen(false)}
                className="bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha"
                data-testid="button-continue-shopping"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1 p-5">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-4 bg-latte-beige/50 rounded-lg"
                      data-testid={`cart-item-${item.product.id}`}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-md"
                        data-testid={`cart-item-img-${item.product.id}`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 
                          className="font-display text-sm font-semibold text-latte-mocha truncate"
                          data-testid={`cart-item-name-${item.product.id}`}
                        >
                          {item.product.name}
                        </h3>
                        <p 
                          className="font-body text-sm text-latte-gold font-semibold mt-1"
                          data-testid={`cart-item-price-${item.product.id}`}
                        >
                          ${item.product.price.toFixed(2)}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-3">
                          <div className="flex items-center gap-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7 border-latte-mocha/20"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              data-testid={`button-decrease-${item.product.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span 
                              className="w-8 text-center font-body text-sm font-medium text-latte-mocha"
                              data-testid={`cart-item-quantity-${item.product.id}`}
                            >
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-7 w-7 border-latte-mocha/20"
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              data-testid={`button-increase-${item.product.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-latte-mocha/50 hover:text-red-500"
                            onClick={() => removeFromCart(item.product.id)}
                            data-testid={`button-remove-${item.product.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="p-5 border-t border-latte-beige space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-body text-sm text-latte-mocha/70">
                    Subtotal
                  </span>
                  <span 
                    className="font-display text-xl font-semibold text-latte-gold"
                    data-testid="cart-subtotal"
                  >
                    ${getSubtotal().toFixed(2)}
                  </span>
                </div>
                <p className="font-body text-xs text-latte-mocha/50 text-center">
                  Shipping and taxes calculated at checkout
                </p>
                <Link href="/checkout" onClick={() => setIsCartOpen(false)}>
                  <Button
                    className="w-full bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha py-6 text-base font-semibold"
                    data-testid="button-checkout"
                  >
                    Proceed to Checkout
                  </Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
