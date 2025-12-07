import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Returns() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12 max-w-4xl mx-auto px-6">
      <Link href="/">
        <span className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </span>
      </Link>

      <h1 className="text-4xl font-serif text-[#4A3B32] mb-8" data-testid="text-returns-title">Returns & Exchanges</h1>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6 text-gray-700 leading-relaxed">
        <p className="text-lg">We want you to love your Root Rituals purchase. If you are not completely satisfied, we are here to help.</p>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">30-Day Return Policy</h3>
          <p>You may return products within <strong>30 days</strong> of delivery for a full refund or exchange. To be eligible for a return:</p>
          <ul className="list-disc ml-5 mt-2 space-y-1">
            <li>The item must be in its original packaging.</li>
            <li>The product must be at least 50% full (we accept opened products if they didn't work for you).</li>
            <li>Proof of purchase (Order ID) is required.</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">How to Initiate a Return</h3>
          <p>Please email our support team at <a href="mailto:support@rootrituals.in" className="text-[#D4A373] hover:underline" data-testid="link-support-email">support@rootrituals.in</a> with your Order ID and the reason for return. We will send you a prepaid shipping label within 24 hours.</p>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">Refund Process</h3>
          <p>Once we receive your return, we will inspect it and notify you. Approved refunds will be processed to your original payment method within 5-7 business days.</p>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">Damaged Items</h3>
          <p>If you received a damaged or incorrect item, please contact us immediately with a photo. We will send a replacement free of charge.</p>
        </section>
      </div>
    </div>
  );
}
