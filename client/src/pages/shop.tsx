import { useState, useMemo } from "react";
import { Link } from "wouter";
import { products, Product } from "../../../shared/schema";
import { Star, ShoppingCart, Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

const getUniqueValues = (key: keyof Product) => {
  return Array.from(new Set(products.map(p => p[key]).filter(Boolean)));
};

export default function Shop() {
  const { toast } = useToast();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedHairTypes, setSelectedHairTypes] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = products;
    if (selectedCategories.length > 0) result = result.filter(p => selectedCategories.includes(p.category));
    if (selectedConcerns.length > 0) result = result.filter(p => selectedConcerns.includes(p.concern));
    if (selectedHairTypes.length > 0) result = result.filter(p => selectedHairTypes.includes(p.hairType));

    if (sortOption === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    else if (sortOption === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    else if (sortOption === "rating") result = [...result].sort((a, b) => b.rating - a.rating);

    return result;
  }, [selectedCategories, selectedConcerns, selectedHairTypes, sortOption]);

  const addToCart = (product: Product) => {
    const existingCart = JSON.parse(localStorage.getItem('rootrituals_cart') || '[]');
    const existingItemIndex = existingCart.findIndex((item: any) => item.product?.id === product.id);
    if (existingItemIndex > -1) existingCart[existingItemIndex].quantity += 1;
    else existingCart.push({ product, quantity: 1, selectedSize: "Standard" });
    localStorage.setItem('rootrituals_cart', JSON.stringify(existingCart));
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Added to Cart", description: `${product.name} added.` });
  };

  const toggleFilter = (value: string, state: string[], setState: any) => {
    setState(state.includes(value) ? state.filter(item => item !== value) : [...state, value]);
  };

  const FilterSection = ({ title, options, state, setState }: any) => (
    <div className="mb-8 border-b border-[#F5E6D3] pb-6 last:border-0">
      <h3 className="font-serif text-lg text-[#4A3B32] mb-4 font-bold">{title}</h3>
      <div className="space-y-3">
        {options.map((option: string) => (
          <div key={option} className="flex items-center space-x-3">
            <Checkbox 
              id={`${title}-${option}`} 
              checked={state.includes(option)}
              onCheckedChange={() => toggleFilter(option, state, setState)}
              className="border-[#4A3B32] data-[state=checked]:bg-[#4A3B32] data-[state=checked]:text-white"
              data-testid={`checkbox-${title.toLowerCase()}-${option.toLowerCase().replace(/[\/\s]/g, '-')}`}
            />
            <label htmlFor={`${title}-${option}`} className="text-sm text-gray-600 cursor-pointer capitalize hover:text-[#D4A373]">{option}</label>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center text-sm text-gray-500 mb-8">
          <Link href="/"><span className="hover:text-[#4A3B32] cursor-pointer" data-testid="link-breadcrumb-home">Home</span></Link>
          <span className="mx-2">/</span>
          <span className="text-[#4A3B32] font-medium" data-testid="text-breadcrumb-current">Shop All</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif font-bold text-[#4A3B32]">Filters</h2>
                <button 
                  onClick={() => {setSelectedCategories([]); setSelectedConcerns([]); setSelectedHairTypes([]);}} 
                  className="text-xs text-[#D4A373] hover:underline"
                  data-testid="button-clear-filters"
                >
                  Clear All
                </button>
              </div>
              <FilterSection title="Category" options={getUniqueValues("category")} state={selectedCategories} setState={setSelectedCategories} />
              <FilterSection title="Concern" options={getUniqueValues("concern")} state={selectedConcerns} setState={setSelectedConcerns} />
              <FilterSection title="Hair Type" options={getUniqueValues("hairType")} state={selectedHairTypes} setState={setSelectedHairTypes} />
            </div>
          </aside>

          <main className="flex-1">
            <div className="flex flex-wrap justify-between items-center mb-8 gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <p className="text-gray-500 text-sm" data-testid="text-product-count">
                Showing <strong className="text-[#4A3B32]">{filteredProducts.length}</strong> products
              </p>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  className="lg:hidden border-[#E5E5E5] text-[#4A3B32]" 
                  onClick={() => setMobileFiltersOpen(true)}
                  data-testid="button-mobile-filters"
                >
                  <Filter className="w-4 h-4 mr-2" /> Filters
                </Button>
                <select 
                  value={sortOption} 
                  onChange={(e) => setSortOption(e.target.value)} 
                  className="bg-white border border-[#E5E5E5] text-[#4A3B32] text-sm rounded-md px-3 py-2 focus:outline-none focus:border-[#4A3B32]"
                  data-testid="select-sort"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-400 text-lg">No products match your filters.</p>
                <button 
                  onClick={() => {setSelectedCategories([]); setSelectedConcerns([]); setSelectedHairTypes([]);}} 
                  className="text-[#4A3B32] underline mt-2"
                  data-testid="button-clear-filters-empty"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
                    data-testid={`card-product-${product.id}`}
                  >
                    <Link href={`/product/${product.id}`}>
                      <div className="relative aspect-square bg-gray-100 overflow-hidden cursor-pointer">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700"/>
                        {product.isBestseller && <span className="absolute top-2 left-2 bg-[#D4A373] text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider">Best Seller</span>}
                        {product.isNew && <span className="absolute top-2 right-2 bg-[#4A3B32] text-white text-[10px] uppercase font-bold px-2 py-1 tracking-wider">New</span>}
                        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition duration-300 flex justify-center">
                          <Button className="w-full bg-white/90 backdrop-blur text-[#4A3B32] hover:bg-[#4A3B32] hover:text-white transition shadow-lg">View Details</Button>
                        </div>
                      </div>
                    </Link>
                    <div className="p-5">
                      <div className="text-xs text-[#D4A373] font-bold uppercase tracking-wider mb-1">{product.category}</div>
                      <Link href={`/product/${product.id}`}>
                        <h3 className="font-serif text-lg text-[#4A3B32] font-bold leading-tight mb-2 cursor-pointer hover:text-[#D4A373] transition">{product.name}</h3>
                      </Link>
                      <p className="text-sm text-gray-500 mb-3 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                          <span className="text-sm text-gray-500 font-medium">{product.rating}</span>
                        </div>
                        <span className="text-lg font-bold text-gray-900" data-testid={`text-price-${product.id}`}>₹{product.price.toLocaleString()}</span>
                      </div>
                      <Button 
                        onClick={() => addToCart(product)} 
                        variant="ghost" 
                        className="w-full mt-4 border border-[#E5E5E5] text-[#4A3B32] hover:bg-[#4A3B32] hover:text-white hover:border-[#4A3B32]"
                        data-testid={`button-add-cart-${product.id}`}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-serif font-bold text-[#4A3B32]">Filters</h2>
              <button onClick={() => setMobileFiltersOpen(false)} data-testid="button-close-mobile-filters">
                <X className="w-6 h-6 text-[#4A3B32]" />
              </button>
            </div>
            <FilterSection title="Category" options={getUniqueValues("category")} state={selectedCategories} setState={setSelectedCategories} />
            <FilterSection title="Concern" options={getUniqueValues("concern")} state={selectedConcerns} setState={setSelectedConcerns} />
            <FilterSection title="Hair Type" options={getUniqueValues("hairType")} state={selectedHairTypes} setState={setSelectedHairTypes} />
            <Button 
              className="w-full mt-6 bg-[#4A3B32] text-white hover:bg-[#3E3129]"
              onClick={() => setMobileFiltersOpen(false)}
              data-testid="button-apply-filters"
            >
              Apply Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
