import { CheckCircle, Package, Mail, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Success() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col pt-24">
      <div className="flex-1 flex items-center justify-center py-12 px-4">
        <Card 
          className="max-w-lg w-full p-8 md:p-12 bg-[#F5E6D3] border-0 text-center"
          data-testid="success-card"
        >
          <div className="w-20 h-20 bg-[#D4A373]/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle 
              className="h-12 w-12 text-[#D4A373]" 
              data-testid="success-icon"
            />
          </div>

          <h1 
            className="font-serif text-3xl md:text-4xl font-bold text-[#4A3B32] mb-4"
            data-testid="success-title"
          >
            Thank You for Your Order!
          </h1>

          <p 
            className="text-base text-[#4A3B32]/70 mb-8 leading-relaxed"
            data-testid="success-message"
          >
            Your order has been successfully placed. We're preparing your 
            hair care products with care and they'll be on their way soon.
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-[#FAFAFA] rounded-lg p-4 space-y-2">
              <Package className="h-6 w-6 text-[#D4A373] mx-auto" />
              <p className="text-xs text-[#4A3B32]/70">
                Ships in 2-3 days
              </p>
            </div>
            <div className="bg-[#FAFAFA] rounded-lg p-4 space-y-2">
              <Mail className="h-6 w-6 text-[#D4A373] mx-auto" />
              <p className="text-xs text-[#4A3B32]/70">
                Confirmation sent
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Link href="/">
              <Button
                size="lg"
                className="w-full bg-[#4A3B32] text-white hover:bg-[#3E3129] py-6"
                data-testid="button-continue-shopping"
              >
                Continue Shopping
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <p className="text-xs text-[#4A3B32]/50 mt-6" data-testid="text-support-email">
            Questions? Contact us at support@rootrituals.in
          </p>
        </Card>
      </div>
    </div>
  );
}
