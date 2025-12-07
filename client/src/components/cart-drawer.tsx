import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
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

  // Load items when drawer opens (Safe Mode)
  useEffect(() => {
    if (isOpen) {
      try {
        const cart = JSON.parse(localStorage.getItem("brownbeauty_cart") || "[]");
        setItems(cart);
      } catch (e) {
        console.error("Cart data corrupted, resetting.");
        setItems([]);
        localStorage.setItem("brownbeauty_cart", "[]");
      }
    }
  }, [isOpen]);

  const updateQuantity = (id: string, delta: number) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0);

    setItems(newItems);
    localStorage.setItem("brownbeauty_cart", JSON.stringify(newItems));
    window.dispatchEvent(new Event("cart-updated"));
  };

  // Safe Subtotal Calculation (prevents crashes if price is missing)
  const subtotal = items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FAFAFA] h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">

        {/* Header */}
        <div className="p-6 border-b border-[#F5E6D3] flex justify-between items-center bg-white">
          <h2 className="text-2xl font-serif text-[#4A3B32]">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4 min-h-[400px]">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p>Your cart is empty.</p>
              <Button variant="outline" onClick={onClose} className="border-[#4A3B32] text-[#4A3B32]">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <img src={item.image || ""} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-[#4A3B32] text-sm leading-tight mb-1">{item.name}</h3>
                      {item.selectedSize && <p className="text-xs text-gray-500">{item.selectedSize}</p>}
                    </div>
                    <div className="flex justify-between items-end">
                      {/* Price in Rupees */}
                      <p className="font-bold text-gray-900">₹{(item.price || 0).toLocaleString()}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-[#FAFAFA] rounded-full px-2 py-1 border border-gray-200">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-[#D4A373]">
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-[#D4A373]">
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

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-[#F5E6D3] space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold text-[#4A3B32]">₹{subtotal.toLocaleString()}</span>
            </div>
            <p className="text-xs text-center text-gray-400">Shipping & taxes calculated at checkout</p>

            <Link href="/checkout">
              <Button onClick={onClose} className="w-full bg-[#4A3B32] hover:bg-[#3E3129] text-white py-6 text-lg rounded-full shadow-lg">
                Checkout Now
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}