                import { useState, useEffect } from "react";
                import { Link, useLocation } from "wouter";
                import { ArrowLeft, Lock, CreditCard } from "lucide-react";
                import { Button } from "@/components/ui/button";
                import { Input } from "@/components/ui/input";
                import { useToast } from "@/hooks/use-toast";

                // Add Razorpay type definition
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

                  // Load cart from LocalStorage
                  useEffect(() => {
                    try {
                      const cart = JSON.parse(localStorage.getItem("brownbeauty_cart") || "[]");
                      setItems(cart);
                    } catch (e) {
                      setItems([]);
                    }
                  }, []);

                  // Calculate Totals (Safe Mode)
                  const subtotal = items.reduce((acc, item) => acc + (item.price || 0) * item.quantity, 0);

                  // Shipping Logic: Free if subtotal > ₹2000, else ₹150
                  const shipping = subtotal > 2000 ? 0 : 150;

                  const total = subtotal + shipping;

                  const handlePayment = () => {
                    setIsProcessing(true);

                    // Load Razorpay Script dynamically if not present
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
                      key: "rzp_test_1DP5mmOlF5G5ag", // Dummy Test Key
                      amount: total * 100, // Amount in paise (e.g. 10000 = ₹100)
                      currency: "INR",
                      name: "BrownBeauty",
                      description: "Luxury Hair Care Purchase",
                      image: "https://images.unsplash.com/photo-1585232561307-3f8035252835?auto=format&fit=crop&w=200&q=80",
                      handler: function (response: any) {
                        // Payment Success Logic
                        localStorage.removeItem("brownbeauty_cart");
                        window.dispatchEvent(new Event("cart-updated"));

                        toast({
                          title: "Order Confirmed!",
                          description: `Payment ID: ${response.razorpay_payment_id}`,
                        });

                        // Redirect to Home (or a Success page if you make one)
                        setLocation("/"); 
                      },
                      prefill: {
                        name: "Guest User",
                        email: "guest@example.com",
                        contact: "9999999999",
                      },
                      theme: {
                        color: "#4A3B32", // Your brand color (Mocha)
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
                        <h1 className="text-2xl font-serif text-[#4A3B32] mb-4">Your cart is empty</h1>
                        <Link href="/">
                          <Button className="bg-[#4A3B32] text-white hover:bg-[#3E3129]">Return to Shop</Button>
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12">
                      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <Link href="/">
                          <div className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium">
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
                          </div>
                        </Link>

                        <h1 className="text-4xl font-serif text-[#4A3B32] mb-8">Checkout</h1>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                          {/* Left Column: Forms */}
                          <div className="lg:col-span-2 space-y-8">

                            {/* Shipping Form */}
                            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                              <h2 className="text-xl font-bold text-[#4A3B32] mb-6 flex items-center">
                                <span className="bg-[#D4A373] text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                                Shipping Information
                              </h2>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-gray-700">First Name</label>
                                  <Input placeholder="Jane" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-gray-700">Last Name</label>
                                  <Input placeholder="Doe" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                                  <Input type="email" placeholder="jane@example.com" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                  <label className="text-sm font-medium text-gray-700">Street Address</label>
                                  <Input placeholder="123 Luxury Lane" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-gray-700">City</label>
                                  <Input placeholder="Mumbai" />
                                </div>
                                <div className="space-y-2">
                                  <label className="text-sm font-medium text-gray-700">Zip Code</label>
                                  <Input placeholder="400001" />
                                </div>
                              </div>
                            </div>

                            {/* Payment Method */}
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

                          {/* Right Column: Order Summary */}
                          <div className="lg:col-span-1">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-24">
                              <h3 className="font-serif text-xl font-bold text-[#4A3B32] mb-6">Order Summary</h3>

                              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
                                {items.map((item) => (
                                  <div key={item.id} className="flex gap-4">
                                    <div className="w-16 h-16 bg-gray-100 rounded-md overflow-hidden shrink-0">
                                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm font-medium text-[#4A3B32] line-clamp-1">{item.name}</p>
                                      <p className="text-xs text-gray-500">Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}</p>
                                      <p className="text-sm font-bold text-gray-900">₹{((item.price || 0) * item.quantity).toLocaleString()}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-3 pt-6 border-t border-gray-100">
                                <div className="flex justify-between text-sm text-gray-600">
                                  <span>Subtotal</span>
                                  <span>₹{subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm text-gray-600">
                                  <span>Shipping</span>
                                  <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-[#4A3B32] pt-3 border-t border-gray-100">
                                  <span>Total</span>
                                  <span>₹{total.toLocaleString()}</span>
                                </div>
                              </div>

                              <Button 
                                onClick={handlePayment} 
                                disabled={isProcessing}
                                className="w-full mt-8 bg-[#4A3B32] hover:bg-[#3E3129] text-white py-6 text-lg rounded-lg shadow-lg"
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