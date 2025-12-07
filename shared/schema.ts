import { pgTable, text, serial, integer, boolean, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

// 1. DATABASE TABLES & AUTH
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// 2. CHECKOUT SCHEMA
export const checkoutFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(10, "Please enter a complete address"),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

// 3. PRODUCT INTERFACES
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  ingredients: string;
  benefits: string;
  hairType: string;
  concern: string;
  rating: number;
  isBestseller: boolean;
  isNew: boolean;
  directions: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}

// 4. UPDATED PRODUCT DATA (INR PRICING)
export const products: Product[] = [
  {
    id: "1",
    name: "Argan Oil Rejuvenating Shampoo",
    price: 1999, // Changed from 24
    description: "Deeply nourishing shampoo for dry and damaged hair.",
    image: "https://images.unsplash.com/photo-1585232561307-3f8035252835?auto=format&fit=crop&w=600&q=80",
    category: "shampoo",
    hairType: "Dry/Damaged",
    concern: "Damage",
    rating: 4.8,
    isBestseller: true,
    isNew: false,
    ingredients: "Argan Oil, Vitamin E, Keratin, Aloe Vera",
    benefits: "Restores shine, Reduces frizz, Strengthens roots",
    directions: "Apply to wet hair. Massage into scalp for 2 minutes. Rinse thoroughly."
  },
  {
    id: "2",
    name: "Silk Protein Conditioner",
    price: 2199, // Changed from 26
    description: "Smooths frizz and adds shine with natural silk proteins.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "conditioner",
    hairType: "Frizzy",
    concern: "Frizz",
    rating: 4.7,
    isBestseller: true,
    isNew: false,
    ingredients: "Silk Protein, Shea Butter, Coconut Oil",
    benefits: "Detangles instantly, Adds mirror-like shine",
    directions: "Apply to lengths and ends. Leave for 3-5 minutes. Rinse with cool water."
  },
  {
    id: "3",
    name: "Keratin Hair Mask Treatment",
    price: 2899, // Changed from 35
    description: "Intensive repair mask for strengthened hair bonds.",
    image: "https://images.unsplash.com/photo-1556228720-19873de3995d?auto=format&fit=crop&w=600&q=80",
    category: "treatment",
    hairType: "Damaged",
    concern: "Damage",
    rating: 4.9,
    isBestseller: false,
    isNew: true,
    ingredients: "Hydrolyzed Keratin, Biotin, Jojoba Oil",
    benefits: "Repairs damage, Prevents breakage, Deep hydration",
    directions: "Use weekly. Apply generously to damp hair. Leave for 15 mins. Rinse well."
  },
  {
    id: "4",
    name: "Rosemary Scalp Serum",
    price: 2399, // Changed from 29
    description: "Promotes hair growth and scalp health.",
    image: "https://images.unsplash.com/photo-1629198727546-f9e785340eb4?auto=format&fit=crop&w=600&q=80",
    category: "serum",
    hairType: "Thinning",
    concern: "Growth",
    rating: 4.6,
    isBestseller: false,
    isNew: true,
    ingredients: "Rosemary Oil, Peppermint, Tea Tree Oil",
    benefits: "Stimulates growth, Soothes itchiness, Removes buildup",
    directions: "Apply drops directly to scalp. Massage gently. Do not rinse."
  },
  {
    id: "5",
    name: "Bamboo Wide-Tooth Detangler",
    price: 999, // Changed from 12
    description: "Gentle detangling to prevent breakage.",
    image: "https://images.unsplash.com/photo-1571781926291-28059f04f454?auto=format&fit=crop&w=600&q=80",
    category: "tools",
    hairType: "Curly/Wavy",
    concern: "Breakage",
    rating: 5.0,
    isBestseller: false,
    isNew: false,
    ingredients: "100% Natural Bamboo",
    benefits: "Anti-static, Eco-friendly, Gentle on wet hair",
    directions: "Start detangling from the ends and work your way up to the roots."
  },
  {
    id: "6",
    name: "Heat Protectant Spray",
    price: 1499, // Changed from 18
    description: "Shields hair from heat damage up to 450°F.",
    image: "https://images.unsplash.com/photo-1624456733284-81498b3c678a?auto=format&fit=crop&w=600&q=80",
    category: "styling",
    hairType: "All",
    concern: "Protection",
    rating: 4.5,
    isBestseller: true,
    isNew: false,
    ingredients: "Thermal Guard Complex, Argan Oil",
    benefits: "Protects up to 450°F, Adds shine, Non-greasy",
    directions: "Spray evenly on damp hair before blow-drying."
  },
  {
    id: "7",
    name: "Organic Coconut Hair Oil",
    price: 1799,
    description: "Pure organic oil for deep hydration.",
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80",
    category: "oil",
    hairType: "Dry",
    concern: "Dryness",
    rating: 4.7,
    isBestseller: true,
    isNew: false,
    ingredients: "Cold Pressed Coconut Oil, Vitamin E",
    benefits: "Deep conditioning, Prevents protein loss",
    directions: "Warm oil in hands and massage into scalp. Leave overnight."
  },
  {
    id: "8",
    name: "Volumizing Root Mousse",
    price: 1599,
    description: "Adds lift and volume without stickiness.",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=600&q=80",
    category: "styling",
    hairType: "Fine/Flat",
    concern: "Volume",
    rating: 4.4,
    isBestseller: false,
    isNew: true,
    ingredients: "Rice Protein, Aloe Vera",
    benefits: "Adds volume, Lightweight hold",
    directions: "Apply small amount to damp roots before blow-drying upside down."
  },
  {
    id: "9",
    name: "Curl Defining Cream",
    price: 1699,
    description: "Enhances natural curls and reduces frizz.",
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=600&q=80",
    category: "styling",
    hairType: "Curly",
    concern: "Frizz",
    rating: 4.8,
    isBestseller: true,
    isNew: false,
    ingredients: "Shea Butter, Flaxseed Oil",
    benefits: "Defines curls, Eliminates frizz",
    directions: "Rake through soaking wet hair. Scrunch and air dry."
  },
  {
    id: "10",
    name: "Dry Shampoo Fresh Volume",
    price: 1249,
    description: "Refreshes hair instantly between washes.",
    image: "https://images.unsplash.com/photo-1623696144866-1c2583259838?auto=format&fit=crop&w=600&q=80",
    category: "shampoo",
    hairType: "Oily",
    concern: "Volume",
    rating: 4.6,
    isBestseller: false,
    isNew: false,
    ingredients: "Rice Starch, Charcoal",
    benefits: "Absorbs oil, Adds volume",
    directions: "Spray 6 inches away from roots. Massage and brush out."
  }
];