import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12 max-w-4xl mx-auto px-6">
      <Link href="/">
        <span className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline" data-testid="link-back-home">
          <ArrowLeft className="w-4 h-4 mr-2" /> Home
        </span>
      </Link>
      <h1 className="text-4xl font-serif text-[#4A3B32] mb-8" data-testid="text-faq-title">Frequently Asked Questions</h1>
      <div className="space-y-6">
        {[
          { q: "Are the products authentic?", a: "Yes! All Root Rituals products are 100% authentic, sourced directly from brands like Mamaearth, Forest Essentials, and Kama Ayurveda." },
          { q: "Do you ship across India?", a: "Yes, we deliver pan-India. Free shipping on orders above ₹1,000." },
          { q: "How do I track my order?", a: "Once shipped, you will receive a tracking link via email and SMS." },
          { q: "Are these products safe for colored hair?", a: "Absolutely. Many of our products are color-safe and gentle on treated hair." },
          { q: "What is the return policy?", a: "We offer a 30-day return policy. Products must be at least 50% unused with original packaging." }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100" data-testid={`faq-item-${i}`}>
            <h3 className="font-bold text-lg text-[#4A3B32] mb-2">{item.q}</h3>
            <p className="text-gray-600">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
