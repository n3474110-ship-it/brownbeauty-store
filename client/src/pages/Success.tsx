import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Footer } from "@/components/Footer";

export default function Success() {
  return (
    <div className="min-h-screen bg-latte-offwhite flex flex-col">
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card 
          className="max-w-lg w-full p-8 md:p-12 bg-latte-beige border-0 text-center"
          data-testid="success-card"
        >
          <div className="w-20 h-20 bg-latte-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle 
              className="h-12 w-12 text-latte-gold" 
              data-testid="success-icon"
            />
          </div>

          <h1 
            className="font-display text-3xl md:text-4xl font-bold text-latte-mocha mb-4"
            data-testid="success-title"
          >
            Thank You for Your Order!
          </h1>

          <p 
            className="font-body text-base text-latte-mocha/70 mb-8 leading-relaxed"
            data-testid="success-message"
          >
            Your order has been successfully placed. We're preparing your luxury 
            hair care products with care and they'll be on their way soon.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-latte-offwhite rounded-lg p-4 space-y-2">
              <Package className="h-6 w-6 text-latte-gold mx-auto" />
              <p className="font-body text-xs text-latte-mocha/70">
                Ships in 2-3 days
              </p>
            </div>
            <div className="bg-latte-offwhite rounded-lg p-4 space-y-2">
              <Mail className="h-6 w-6 text-latte-gold mx-auto" />
              <p className="font-body text-xs text-latte-mocha/70">
                Confirmation sent
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/">
              <Button
                size="lg"
                className="w-full bg-latte-mocha text-latte-offwhite hover:bg-latte-gold hover:text-latte-mocha py-6"
                data-testid="button-continue-shopping"
              >
                Continue Shopping
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <p className="font-body text-xs text-latte-mocha/50 mt-6">
            Questions? Contact us at support@brownbeauty.com
          </p>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
