import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12 max-w-4xl mx-auto px-6">
      <Link href="/"><span className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline"><ArrowLeft className="w-4 h-4 mr-2" /> Home</span></Link>
      <h1 className="text-4xl font-serif text-[#4A3B32] mb-8">Frequently Asked Questions</h1>
      <div className="space-y-6">
        {[
          { q: "Are your products sulphate-free?", a: "Yes! All BrownBeauty products are 100% sulphate and paraben-free." },
          { q: "Do you ship internationally?", a: "Currently, we only ship within India. International shipping is coming soon." },
          { q: "How do I track my order?", a: "Once shipped, you will receive a tracking link via email and SMS." },
          { q: "Are these products safe for colored hair?", a: "Absolutely. Our formulas are color-safe and gentle." }
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-[#4A3B32] mb-2">{item.q}</h3>
            <p className="text-gray-600">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}