import { Link } from "wouter";
import { products } from "../../../shared/schema";
import { useState } from "react";
import { Search, ArrowRight, Star, ShoppingCart, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"; // Make sure to import Button
import { useCart } from "@/lib/cartContext"; // Import Cart Context

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const { addToCart, items } = useCart(); // Use Cart Hook
  const [addingId, setAddingId] = useState<string | null>(null);

  // Helper to handle Add to Cart
  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    setAddingId(product.id);
    addToCart(product);
    setTimeout(() => setAddingId(null), 1000);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.concern.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const bestsellers = products.filter(p => p.isBestseller);

  const concerns = [
    { title: "Frizz Control", value: "Frizz", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=400&q=80" },
    { title: "Damage Repair", value: "Damage", img: "https://images.unsplash.com/photo-1571199395275-e97d6cb077d1?auto=format&fit=crop&w=400&q=80" },
    { title: "Hair Growth", value: "Growth", img: "https://images.unsplash.com/photo-1629198727546-f9e785340eb4?auto=format&fit=crop&w=400&q=80" },
    { title: "Curl Care", value: "Curly", img: "https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-16">

      {/* 1. Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-[#F5E6D3] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
            Rediscover Your <br/> Natural Shine
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto font-light">
            Luxury organic hair care infused with Argan, Rosemary, and Silk Proteins.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => document.getElementById('shop-all')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-[#4A3B32] text-white text-lg rounded-full hover:bg-[#3E3129] transition shadow-lg"
            >
              Shop Collection
            </button>
          </div>
        </div>
      </section>

      {/* 2. Shop by Concern Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-serif text-[#4A3B32] text-center mb-12">Shop by Concern</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {concerns.map((c) => (
            <div key={c.value} className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square shadow-md" onClick={() => setSearchTerm(c.value)}>
              <img src={c.img} alt={c.title} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-center justify-center">
                <span className="text-white text-xl font-serif tracking-wide border-b-2 border-transparent group-hover:border-white transition-all pb-1">{c.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Bestsellers Section */}
      <section className="py-16 bg-[#F5E6D3]/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-serif text-[#4A3B32]">Bestsellers</h2>
            <Link href="/shop"><span className="text-[#4A3B32] hover:underline cursor-pointer flex items-center">View all <ArrowRight className="w-4 h-4 ml-1"/></span></Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestsellers.slice(0, 4).map((product) => (
              <Link href={`/product/${product.id}`} key={product.id}>
                <div className="group cursor-pointer bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100 mb-4">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                    {product.isBestseller && <span className="absolute top-2 left-2 bg-[#D4A373] text-white text-xs px-2 py-1 uppercase tracking-wider font-bold">Best Seller</span>}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-[#4A3B32] text-lg leading-tight group-hover:text-[#D4A373] transition">{product.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" />
                      <span className="text-xs text-gray-500">{product.rating} (120+)</span>
                    </div>
                    {/* FIXED: RUPEE SYMBOL */}
                    <p className="text-gray-900 font-bold">₹{product.price.toLocaleString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. All Products + Search Section */}
      <section id="shop-all" className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <h2 className="text-3xl font-serif text-[#4A3B32]">All Products</h2>
          <div className="relative w-full md:w-96">
            <Input 
              type="text" 
              placeholder="Search by product, concern..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white border-[#E5E5E5] focus:border-[#4A3B32] h-12 rounded-full"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No products found matching "{searchTerm}"</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id}>
                <div className="group cursor-pointer">
                  <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-4">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition duration-300 flex justify-center">
                       {/* Add to Cart Button */}
                       <Button
                        onClick={(e) => handleAddToCart(e, product)}
                        className={`w-full backdrop-blur shadow-lg transition-all ${
                          addingId === product.id 
                            ? "bg-[#D4A373] text-[#4A3B32]" 
                            : "bg-white/90 text-[#4A3B32] hover:bg-[#4A3B32] hover:text-white"
                        }`}
                      >
                        {addingId === product.id ? (
                          <>Added <Check className="ml-2 w-4 h-4" /></>
                        ) : (
                          "Add to Cart"
                        )}
                      </Button>
                    </div>
                  </div>
                  <h3 className="text-xl font-serif text-[#4A3B32] mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-500 mb-2 capitalize">{product.category} • {product.hairType} Hair</p>
                  {/* FIXED: RUPEE SYMBOL */}
                  <p className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}