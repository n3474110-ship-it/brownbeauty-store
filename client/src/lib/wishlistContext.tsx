import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "../../../shared/schema";
import { useToast } from "@/hooks/use-toast";

interface WishlistContextType {
  items: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const { toast } = useToast();

  // Load from LocalStorage on start
  useEffect(() => {
    const saved = localStorage.getItem("brownbeauty_wishlist");
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  // Save to LocalStorage whenever items change
  useEffect(() => {
    localStorage.setItem("brownbeauty_wishlist", JSON.stringify(items));
  }, [items]);

  const addToWishlist = (product: Product) => {
    if (items.some((i) => i.id === product.id)) return;
    setItems([...items, product]);
    toast({ title: "Added to Wishlist", description: `${product.name} saved to favorites.` });
  };

  const removeFromWishlist = (productId: string) => {
    setItems(items.filter((i) => i.id !== productId));
    toast({ title: "Removed", description: "Item removed from wishlist." });
  };

  const isInWishlist = (productId: string) => {
    return items.some((i) => i.id === productId);
  };

  return (
    <WishlistContext.Provider value={{ items, addToWishlist, removeFromWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}