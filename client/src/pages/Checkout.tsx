import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, CreditCard, Truck, Shield, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useCart } from "@/lib/cartContext";
import { checkoutFormSchema, type CheckoutFormData } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { Footer } from "@/components/Footer";
import { apiRequest } from "@/lib/queryClient";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Checkout() {
  const { items, getSubtotal, getShipping, getTax, getTotal, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      name: "",
      email: "",
      address: "",
    },
  });

  const createOrder = async (customerData: CheckoutFormData, paymentId: string) => {
    try {
      const orderData = {
        customer: customerData,
        items: items,
        subtotal: getSubtotal(),
        shipping: getShipping(),
        tax: getTax(),
        total: getTotal(),
        paymentId: paymentId,
      };

      await apiRequest("POST", "/api/orders", orderData);
      return true;
    } catch (error) {
      console.error("Failed to create order:", error);
      return false;
    }
  };

  const handlePayment = async (data: CheckoutFormData) => {
    setIsProcessing(true);

    const options = {
      key: "rzp_test_1DP5mmOlF5G5ag",
      amount: Math.round(getTotal() * 100),
      currency: "USD",
      name: "BrownBeauty",
      description: "Luxury Hair Care Products",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=100&h=100&fit=crop",
      handler: async function (response: any) {
        const paymentId = response.razorpay_payment_id || `demo_${Date.now()}`;
        
        const orderCreated = await createOrder(data, paymentId);
        
        if (orderCreated) {
          clearCart();
          toast({
            title: "Payment Successful",
            description: "Your order has been placed successfully!",
          });
          setLocation("/success");
        } else {
          toast({
            title: "Order Error",
            description: "Payment received but failed to create order. Please contact support.",
            variant: "destructive",
          });
        }
        setIsProcessing(false);
      },
      prefill: {
        name: data.name,
        email: data.email,
      },
      notes: {
        address: data.address,
      },
      theme: {
        color: "#4A3B32",
      },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
          toast({
            title: "Payment Cancelled",
            description: "Your payment was cancelled. Your cart items are still saved.",
          });
        },
      },
    };

    try {
      const razorpay = new window.Razorpay(options);
      razorpay.on("payment.failed", function (response: any) {
        setIsProcessing(false);
        toast({
          title: "Payment Failed",
          description: response.error?.description || "Payment could not be processed. Please try again.",
          variant: "destructive",
        });
      });
      razorpay.open();
    } catch (error) {
      setIsProcessing(false);
      toast({
        title: "Payment Error",
        description: "Unable to initiate payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: CheckoutFormData) => {
    handlePayment(data);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-latte-offwhite flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="max-w-md space-y-6">
            <h1 
              className="font-display text-3xl font-bold text-latte-mocha"
              data-testid="checkout-empty-title"
            >
              Your Cart is Empty
            </h1>
            <p className="font-body text-latte-mocha/70">
              Add some luxury hair care products to your cart before checking out.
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
            <span className="font-body text-sm">Continue Shopping</span>
          </Link>

          <h1 
            className="font-display text-3xl md:text-4xl font-bold text-latte-mocha mb-8"
            data-testid="checkout-title"
          >
            Checkout
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="order-2 lg:order-1">
              <Card className="p-6 md:p-8 bg-latte-offwhite border border-latte-beige">
                <h2 
                  className="font-display text-xl font-semibold text-latte-mocha mb-6"
                  data-testid="checkout-form-title"
                >
                  Shipping Information
                </h2>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm font-medium text-latte-mocha">
                            Full Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter your full name"
                              className="bg-latte-beige/50 border-latte-beige focus-visible:ring-latte-gold"
                              disabled={isProcessing}
                              data-testid="input-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm font-medium text-latte-mocha">
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              type="email"
                              placeholder="Enter your email"
                              className="bg-latte-beige/50 border-latte-beige focus-visible:ring-latte-gold"
                              disabled={isProcessing}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-body text-sm font-medium text-latte-mocha">
                            Shipping Address
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter your complete address"
                              className="bg-latte-beige/50 border-latte-beige focus-visible:ring-latte-gold"
                              disabled={isProcessing}
                              data-testid="input-address"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isProcessing}
                      className="w-full bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha py-6 text-base font-semibold disabled:opacity-70"
                      data-testid="button-pay-now"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-5 w-5 mr-2" />
                          Pay Now - ${getTotal().toFixed(2)}
                        </>
                      )}
                    </Button>
                  </form>
                </Form>

                <div className="mt-8 pt-6 border-t border-latte-beige">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="space-y-2">
                      <Shield className="h-6 w-6 text-latte-gold mx-auto" />
                      <p className="font-body text-xs text-latte-mocha/70">
                        Secure Payment
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Truck className="h-6 w-6 text-latte-gold mx-auto" />
                      <p className="font-body text-xs text-latte-mocha/70">
                        Fast Shipping
                      </p>
                    </div>
                    <div className="space-y-2">
                      <CreditCard className="h-6 w-6 text-latte-gold mx-auto" />
                      <p className="font-body text-xs text-latte-mocha/70">
                        Easy Returns
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <div className="order-1 lg:order-2">
              <Card className="p-6 md:p-8 bg-latte-beige border-0 lg:sticky lg:top-24">
                <h2 
                  className="font-display text-xl font-semibold text-latte-mocha mb-6"
                  data-testid="order-summary-title"
                >
                  Order Summary
                </h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4"
                      data-testid={`order-item-${item.product.id}`}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-sm font-semibold text-latte-mocha truncate">
                          {item.product.name}
                        </h3>
                        <p className="font-body text-xs text-latte-mocha/60 mt-1">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-body text-sm font-semibold text-latte-mocha">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator className="bg-latte-mocha/10 my-6" />

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-latte-mocha/70">
                      Subtotal
                    </span>
                    <span 
                      className="font-body text-sm font-medium text-latte-mocha"
                      data-testid="order-subtotal"
                    >
                      ${getSubtotal().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-latte-mocha/70">
                      Shipping
                    </span>
                    <span 
                      className="font-body text-sm font-medium text-latte-mocha"
                      data-testid="order-shipping"
                    >
                      ${getShipping().toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body text-sm text-latte-mocha/70">
                      Tax (8%)
                    </span>
                    <span 
                      className="font-body text-sm font-medium text-latte-mocha"
                      data-testid="order-tax"
                    >
                      ${getTax().toFixed(2)}
                    </span>
                  </div>
                </div>

                <Separator className="bg-latte-mocha/10 my-6" />

                <div className="flex justify-between items-center">
                  <span className="font-display text-lg font-semibold text-latte-mocha">
                    Total
                  </span>
                  <span 
                    className="font-display text-2xl font-bold text-latte-gold"
                    data-testid="order-total"
                  >
                    ${getTotal().toFixed(2)}
                  </span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
