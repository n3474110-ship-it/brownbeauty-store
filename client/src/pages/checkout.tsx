import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Lock, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const [items, setItems] = useState<any[]>([]);
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    try {
      const cart = JSON.parse(localStorage.getItem("rootrituals_cart") || "[]");
      setItems(cart);
    } catch (e) {
      setItems([]);
    }
  }, []);

  const getItemPrice = (item: any) => item.product?.price || item.price || 0;
  const getItemName = (item: any) => item.product?.name || item.name || "";
  const getItemImage = (item: any) => item.product?.image || item.image || "";

  const subtotal = items.reduce((acc, item) => acc + getItemPrice(item) * item.quantity, 0);
  const shipping = subtotal > 1000 ? 0 : 99;
  const total = subtotal + shipping;

  const handlePayment = () => {
    setIsProcessing(true);

    if (!window.Razorpay) {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => openPaymentModal();
      script.onerror = () => {
        toast({ title: "Error", description: "Could not load payment gateway.", variant: "destructive" });
        setIsProcessing(false);
      };
      document.body.appendChild(script);
    } else {
      openPaymentModal();
    }
  };

  const openPaymentModal = () => {
    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag",
      amount: total * 100,
      currency: "INR",
      name: "Root Rituals",
      description: "Indian Hair Care Purchase",
      image: "https://images.unsplash.com/photo-1585232561307-3f8035252835?auto=format&fit=crop&w=200&q=80",
      handler: function (response: any) {
        localStorage.removeItem("rootrituals_cart");
        window.dispatchEvent(new Event("cart-updated"));

        toast({
          title: "Order Confirmed!",
          description: `Payment ID: ${response.razorpay_payment_id}`,
        });

        setLocation("/"); 
      },
      prefill: {
        name: "Guest User",
        email: "guest@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#4A3B32",
      },
      modal: {
        ondismiss: function() {
          setIsProcessing(false);
        }
      }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] pt-32 pb-12 flex flex-col items-center justify-center font-sans">
        <h1 className="text-2xl font-serif text-[#4A3B32] mb-4" data-testid="text-empty-cart">Your cart is empty</h1>
        <Link href="/shop">
          <Button className="bg-[#4A3B32] text-white hover:bg-[#3E3129]" data-testid="button-return-to-shop">Return to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/shop">
          <div className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium" data-testid="link-back-to-shop">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
          </div>
        </Link>

        <h1 className="text-4xl font-serif text-[#4A3B32] mb-8" data-testid="text-checkout-title">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#4A3B32] mb-6 flex items-center">
                <span className="bg-[#D4A373] text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">First Name</label>
                  <Input placeholder="Priya" data-testid="input-first-name" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                  <Input placeholder="Sharma" data-testid="input-last-name" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input type="email" placeholder="priya@example.com" data-testid="input-email" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-medium text-gray-700">Street Address</label>
                  <Input placeholder="123 MG Road" data-testid="input-address" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">City</label>
                  <Input placeholder="Mumbai" data-testid="input-city" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Pin Code</label>
                  <Input placeholder="400001" data-testid="input-pincode" />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#4A3B32] mb-4 flex items-center">
                <span className="bg-[#D4A373] text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                Payment Method
              </h2>
              <div className="p-4 border border-[#4A3B32] bg-[#F5E6D3]/20 rounded-lg flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-3">
                  <CreditCard className="text-[#4A3B32]" />
                  <span className="font-medium text-[#4A3B32]">Credit Card / UPI / NetBanking (Razorpay)</span>
                </div>
                <Lock className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-serif text-xl font-bold text-[#4A3B32] mb-6" data-testid="text-order-summary">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                {items.map((item, index) => (
                  <div key={index} className="flex gap-4" data-testid={`checkout-item-${index}`}>
                    <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden shrink-0">
                      <img src={getItemImage(item)} alt={getItemName(item)} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#4A3B32] line-clamp-1">{getItemName(item)}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}</p>
                      <p className="text-sm font-bold text-gray-900">₹{(getItemPrice(item) * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span data-testid="text-subtotal">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span data-testid="text-shipping">{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between text-lg font-bold text-[#4A3B32] pt-3 border-t border-gray-100">
                  <span>Total</span>
                  <span data-testid="text-total">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <Button 
                onClick={handlePayment} 
                disabled={isProcessing}
                className="w-full mt-8 bg-[#4A3B32] hover:bg-[#3E3129] text-white py-6 text-lg rounded-lg shadow-lg"
                data-testid="button-pay"
              >
                {isProcessing ? "Processing..." : `Pay ₹${total.toLocaleString()}`}
              </Button>

              <p className="text-xs text-center text-gray-400 mt-4 flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Secure Checkout powered by Razorpay
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
