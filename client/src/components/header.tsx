import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, Menu, X, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { useWishlist } from "@/lib/wishlistContext";
import CartDrawer from "@/components/cart-drawer";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [location] = useLocation();
  const [cartCount, setCartCount] = useState(0);
  const { items } = useWishlist();

  // Listen for cart updates to show the number badge
  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('brownbeauty_cart') || '[]');
      const count = cart.reduce((acc: number, item: any) => acc + item.quantity, 0);
      setCartCount(count);
    };
    window.addEventListener('cart-updated', updateCount);
    updateCount();
    return () => window.removeEventListener('cart-updated', updateCount);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" }, // Links to the new Filter Page
    { name: "Shipping", href: "/shipping" },
    { name: "Returns", href: "/returns" },
    { name: "FAQ", href: "/faq" },
  ];

  return (
    <>
      <nav className="fixed w-full bg-[#FAFAFA]/80 backdrop-blur-md z-40 border-b border-[#F5E6D3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* 1. Logo */}
            <Link href="/">
              <div className="flex-shrink-0 flex items-center cursor-pointer">
                <h1 className="font-serif text-2xl font-bold text-[#4A3B32] tracking-tight">BrownBeauty</h1>
              </div>
            </Link>

            {/* 2. Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span className={`text-sm font-medium transition-colors cursor-pointer hover:text-[#D4A373] ${
                    location === link.href ? "text-[#4A3B32] font-bold" : "text-gray-500"
                  }`}>
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>

            {/* 3. Icons (Search, Wishlist, Cart, Mobile Menu) */}
            <div className="flex items-center space-x-5">
              <button className="text-gray-400 hover:text-[#4A3B32] transition"><Search className="w-5 h-5" /></button>

              {/* Wishlist */}
              <Link href="/wishlist">
                <div className="relative group cursor-pointer">
                  <Heart className="w-5 h-5 text-[#4A3B32] group-hover:text-[#D4A373] transition" />
                  {items.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-[#D4A373] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                      {items.length}
                    </span>
                  )}
                </div>
              </Link>

              {/* Cart (Triggers Drawer) */}
              <button onClick={() => setIsCartOpen(true)} className="relative group cursor-pointer focus:outline-none">
                <ShoppingCart className="w-5 h-5 text-[#4A3B32] group-hover:text-[#D4A373] transition" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#4A3B32] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <button onClick={() => setIsOpen(!isOpen)} className="text-[#4A3B32]">
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-4 space-y-1">
              {navLinks.map((link) => (
                <Link key={link.name} href={link.href}>
                  <span 
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-[#4A3B32] hover:bg-[#F5E6D3]/30 cursor-pointer"
                  >
                    {link.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Cart Drawer Component */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}