import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function Shipping() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12 max-w-4xl mx-auto px-6">
      <Link href="/">
        <span className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </span>
      </Link>

      <h1 className="text-4xl font-serif text-[#4A3B32] mb-8">Shipping Policy</h1>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6 text-gray-700 leading-relaxed">
        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">Processing Time</h3>
          <p>Orders placed before 2:00 PM IST (Mon-Fri) are processed and dispatched the same day. Orders placed after the cutoff or on weekends will be processed the next business day.</p>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">Shipping Rates</h3>
          <ul className="list-disc ml-5 space-y-1">
            <li><strong>Standard Shipping (3-5 Days):</strong> Free for orders over ₹999. Flat rate of ₹50 for orders under ₹999.</li>
            <li><strong>Express Shipping (1-2 Days):</strong> Flat rate of ₹150. Available for select metro cities (Delhi, Mumbai, Bangalore, Chennai).</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">Order Tracking</h3>
          <p>Once your order ships, you will receive an email and SMS with a tracking link. You can also track your order status in your account dashboard.</p>
        </section>

        <section>
          <h3 className="font-bold text-lg text-[#4A3B32] mb-2">International Shipping</h3>
          <p>We currently ship across India. International shipping to the USA, UK, and UAE is coming soon.</p>
        </section>
      </div>
    </div>
  );
}