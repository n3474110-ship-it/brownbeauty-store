import { useRoute } from "wouter";
import { products } from "../../../shared/schema";
import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useWishlist } from "@/lib/wishlistContext"; 
import { Star, Check, ShoppingCart, ArrowLeft, Heart } from "lucide-react"; 

export default function ProductPage() {
  const [, params] = useRoute("/product/:id");
  const product = products.find((p) => p.id === params?.id);
  const [activeTab, setActiveTab] = useState("benefits");
  const [selectedSize, setSelectedSize] = useState("Standard");
  const { toast } = useToast();

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const isLiked = isInWishlist(product.id);

  const toggleWishlist = () => {
    if (isLiked) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const addToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem('rootrituals_cart') || '[]');
    const existingItemIndex = existingCart.findIndex((item: any) => item.product?.id === product.id);

    if (existingItemIndex > -1) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart.push({ product, quantity: 1, selectedSize });
    }

    localStorage.setItem('rootrituals_cart', JSON.stringify(existingCart));
    window.dispatchEvent(new Event('cart-updated'));

    toast({
      title: "Added to Cart",
      description: `${product.name} (${selectedSize}) added.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Link href="/shop">
          <div className="flex items-center text-[#4A3B32] mb-8 cursor-pointer hover:underline font-medium" data-testid="link-back-to-shop">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
          </div>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div className="bg-[#FAF9F6] rounded-2xl overflow-hidden shadow-sm aspect-[4/5] relative group">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              data-testid="img-product"
            />
            {product.isBestseller && <span className="absolute top-4 left-4 bg-[#D4A373] text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">Best Seller</span>}
            {product.isNew && <span className="absolute top-4 right-4 bg-[#4A3B32] text-white px-3 py-1 text-xs font-bold uppercase tracking-wider">New</span>}
          </div>

          <div className="flex flex-col">
            <span className="text-[#D4A373] tracking-widest text-sm font-bold uppercase mb-2">
              {product.category} • {product.hairType} Hair
            </span>
            <h1 className="text-4xl md:text-5xl font-serif text-[#4A3B32] mb-2 leading-tight" data-testid="text-product-name">
              {product.name}
            </h1>

            <div className="flex items-center mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? "fill-[#D4A373] text-[#D4A373]" : "text-gray-300"}`} />
              ))}
              <span className="text-sm text-gray-500 ml-2">({product.rating}) • 128 Reviews</span>
            </div>

            <div className="text-3xl font-bold text-gray-900 mb-6" data-testid="text-product-price">
              ₹{product.price.toLocaleString()}
            </div>

            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {product.description}
            </p>

            <div className="mb-8">
              <span className="block text-sm font-bold text-[#4A3B32] mb-3">Select Size</span>
              <div className="flex gap-3">
                {["Standard", "Jumbo (+ ₹500)"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg text-sm transition ${selectedSize === size ? "border-[#4A3B32] bg-[#4A3B32] text-white" : "border-gray-200 text-gray-600 hover:border-[#4A3B32]"}`}
                    data-testid={`button-size-${size.split(' ')[0].toLowerCase()}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4 mb-10">
              <Button 
                onClick={addToCart}
                className="flex-1 bg-[#4A3B32] hover:bg-[#3E3129] text-white text-lg py-6 rounded-full shadow-lg transition-all hover:shadow-xl"
                data-testid="button-add-to-cart"
              >
                <ShoppingCart className="mr-2 w-5 h-5" /> Add to Cart
              </Button>
              <Button
                onClick={toggleWishlist}
                variant="outline"
                className={`py-6 px-4 rounded-full border-[#4A3B32] ${isLiked ? "bg-[#F5E6D3] text-[#D4A373]" : "text-[#4A3B32] hover:bg-[#F5E6D3]"}`}
                data-testid="button-wishlist"
              >
                <Heart className={`w-6 h-6 ${isLiked ? "fill-[#D4A373]" : ""}`} />
              </Button>
            </div>

            <div className="border-t border-gray-200 pt-8">
              <div className="flex gap-6 mb-6 overflow-x-auto">
                {["benefits", "ingredients", "directions", "reviews"].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2 text-lg capitalize transition-colors whitespace-nowrap ${activeTab === tab ? 'border-b-2 border-[#4A3B32] text-[#4A3B32] font-bold' : 'text-gray-400 hover:text-[#4A3B32]'}`}
                    data-testid={`button-tab-${tab}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="bg-[#F5E6D3] bg-opacity-20 p-6 rounded-xl border border-[#F5E6D3]">
                {activeTab === 'benefits' && (
                  <ul className="space-y-3">
                    {product.benefits?.split(',').map((benefit, i) => (
                      <li key={i} className="flex items-start text-[#4A3B32]">
                        <Check className="w-5 h-5 mr-2 text-[#D4A373]" /> {benefit.trim()}
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'ingredients' && (
                  <p className="text-[#4A3B32] leading-relaxed italic">{product.ingredients}</p>
                )}
                {activeTab === 'directions' && (
                  <p className="text-[#4A3B32] leading-relaxed">{product.directions}</p>
                )}
                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center mb-2">
                        <span className="font-bold text-[#4A3B32] mr-2">Priya S.</span>
                        <div className="flex"><Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" /></div>
                      </div>
                      <p className="text-sm text-gray-600">"Amazing product! My hair fall reduced significantly."</p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center mb-2">
                        <span className="font-bold text-[#4A3B32] mr-2">Rahul K.</span>
                        <div className="flex"><Star className="w-3 h-3 fill-[#D4A373] text-[#D4A373]" /></div>
                      </div>
                      <p className="text-sm text-gray-600">"Best investment for my hair. Highly recommend!"</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
