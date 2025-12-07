import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  product?: {
    id: string;
    name: string;
    price: number;
    image: string;
  };
  id?: string;
  name?: string;
  price?: number;
  image?: string;
  quantity: number;
  selectedSize?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      try {
        const cart = JSON.parse(localStorage.getItem("rootrituals_cart") || "[]");
        setItems(cart);
      } catch (e) {
        console.error("Cart data corrupted, resetting.");
        setItems([]);
        localStorage.setItem("rootrituals_cart", "[]");
      }
    }
  }, [isOpen]);

  const getItemId = (item: CartItem) => item.product?.id || item.id || "";
  const getItemName = (item: CartItem) => item.product?.name || item.name || "";
  const getItemPrice = (item: CartItem) => item.product?.price || item.price || 0;
  const getItemImage = (item: CartItem) => item.product?.image || item.image || "";

  const updateQuantity = (id: string, delta: number) => {
    const newItems = items.map(item => {
      const itemId = getItemId(item);
      if (itemId === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0);

    setItems(newItems);
    localStorage.setItem("rootrituals_cart", JSON.stringify(newItems));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const subtotal = items.reduce((acc, item) => acc + getItemPrice(item) * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-[#FAFAFA] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

        <div className="p-6 border-b border-[#F5E6D3] flex justify-between items-center bg-white">
          <h2 className="text-2xl font-serif text-[#4A3B32]">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition" data-testid="button-close-cart">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <ScrollArea className="flex-1 p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 min-h-[400px]">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p data-testid="text-empty-cart">Your cart is empty.</p>
              <Button variant="outline" onClick={onClose} className="border-[#4A3B32] text-[#4A3B32]" data-testid="button-continue-shopping">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={getItemId(item)} className="flex gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm" data-testid={`cart-item-${getItemId(item)}`}>
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img src={getItemImage(item)} alt={getItemName(item)} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-[#4A3B32] text-sm leading-tight mb-1">{getItemName(item)}</h3>
                      {item.selectedSize && <p className="text-xs text-gray-500">{item.selectedSize}</p>}
                    </div>
                    <div className="flex justify-between items-end">
                      <p className="font-bold text-gray-900">₹{getItemPrice(item).toLocaleString()}</p>

                      <div className="flex items-center gap-3 bg-[#FAFAFA] rounded-full px-2 py-1 border border-gray-200">
                        <button 
                          onClick={() => updateQuantity(getItemId(item), -1)} 
                          className="p-1 hover:text-[#D4A373]"
                          data-testid={`button-decrease-${getItemId(item)}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(getItemId(item), 1)} 
                          className="p-1 hover:text-[#D4A373]"
                          data-testid={`button-increase-${getItemId(item)}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#F5E6D3] space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold text-[#4A3B32]" data-testid="text-subtotal">₹{subtotal.toLocaleString()}</span>
            </div>
            <p className="text-xs text-center text-gray-400">Free shipping on orders over ₹1,000</p>

            <Link href="/checkout">
              <Button onClick={onClose} className="w-full bg-[#4A3B32] hover:bg-[#3E3129] text-white py-6 text-lg rounded-full shadow-lg" data-testid="button-checkout">
                Checkout Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
