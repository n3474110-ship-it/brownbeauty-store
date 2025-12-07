import { Link } from "wouter";
import { useWishlist } from "@/lib/wishlistContext";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/">
          <div className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
          </div>
        </Link>

        <h1 className="text-4xl font-serif text-[#4A3B32] mb-2">My Wishlist</h1>
        <p className="text-gray-500 mb-10">{items.length} items saved</p>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-lg mb-4">Your heart is empty 💔</p>
            <Link href="/">
              <Button className="bg-[#4A3B32] text-white hover:bg-[#3E3129]">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {items.map((product) => (
              <div key={product.id} className="group bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition relative">
                <button 
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-6 right-6 z-10 bg-white/80 p-2 rounded-full text-red-400 hover:text-red-600 hover:bg-white transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <Link href={`/product/${product.id}`}>
                  <div className="cursor-pointer">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100 mb-4">
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-105 transition duration-500" />
                    </div>
                    <h3 className="font-serif text-[#4A3B32] text-lg leading-tight mb-1">{product.name}</h3>
                    {/* UPDATED TO RUPEE */}
                    <p className="text-gray-900 font-bold">₹{product.price.toLocaleString()}</p>
                  </div>
                </Link>

                <Link href={`/product/${product.id}`}>
                  <Button variant="outline" className="w-full mt-4 border-[#4A3B32] text-[#4A3B32] hover:bg-[#4A3B32] hover:text-white">
                    <ShoppingCart className="w-4 h-4 mr-2" /> View to Add
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}