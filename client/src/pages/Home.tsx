import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-latte-offwhite">
      <Hero />
      <ProductGrid />
      <Footer />
    </div>
  );
}
