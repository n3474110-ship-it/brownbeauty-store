import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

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

// Product schema
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

// Cart item schema
export interface CartItem {
  product: Product;
  quantity: number;
}

// Order schema
export interface Order {
  id: string;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentId?: string;
  status: "pending" | "paid" | "shipped" | "delivered";
}

// Review schema
export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

// Sample reviews data
export const reviews: Review[] = [
  { id: "r1", productId: "1", customerName: "Sarah M.", rating: 5, comment: "This shampoo transformed my dry, damaged hair! The argan oil leaves it so soft and shiny.", date: "2024-11-15" },
  { id: "r2", productId: "1", customerName: "Jessica L.", rating: 4, comment: "Love the scent and how my hair feels after. Will definitely repurchase.", date: "2024-10-28" },
  { id: "r3", productId: "2", customerName: "Amanda K.", rating: 5, comment: "Best conditioner I've ever used. My curls are so defined and moisturized!", date: "2024-11-20" },
  { id: "r4", productId: "2", customerName: "Michelle R.", rating: 5, comment: "Silk proteins really work - my hair has never felt this smooth.", date: "2024-10-15" },
  { id: "r5", productId: "3", customerName: "Emily T.", rating: 5, comment: "Game changer for my bleached hair. Feels like my natural hair again!", date: "2024-11-10" },
  { id: "r6", productId: "3", customerName: "Rachel B.", rating: 4, comment: "Great mask but you need to leave it on for at least 15 minutes for best results.", date: "2024-09-22" },
  { id: "r7", productId: "4", customerName: "Olivia P.", rating: 5, comment: "Noticed less hair fall within 2 weeks. The rosemary scent is divine!", date: "2024-11-18" },
  { id: "r8", productId: "4", customerName: "Nicole S.", rating: 4, comment: "My scalp feels so much healthier. A little goes a long way.", date: "2024-10-05" },
  { id: "r9", productId: "5", customerName: "Lisa H.", rating: 5, comment: "Finally a comb that doesn't break my curly hair! Beautiful bamboo quality.", date: "2024-11-01" },
  { id: "r10", productId: "5", customerName: "Stephanie W.", rating: 5, comment: "Eco-friendly and works perfectly. Love supporting sustainable products.", date: "2024-10-20" },
  { id: "r11", productId: "6", customerName: "Ashley D.", rating: 5, comment: "My hair stays protected even with daily styling. No more fried ends!", date: "2024-11-12" },
  { id: "r12", productId: "6", customerName: "Brittany C.", rating: 4, comment: "Lightweight formula doesn't weigh down my fine hair. Great heat protection.", date: "2024-09-30" },
];

// Checkout form schema
export const checkoutFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(10, "Please enter a complete address"),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

// Products data
export const products: Product[] = [// Replace the existing products array at the bottom of shared/schema.ts with this:

  export const products: Product[] = [
    {
      id: "1",
      name: "Argan Oil Rejuvenating Shampoo",
      price: 24.00,
      description: "Deeply nourishing shampoo for dry and damaged hair.",
      image: "https://images.unsplash.com/photo-1585232561307-3f8035252835?w=600&h=600&fit=crop",
      category: "shampoo"
    },
    {
      id: "2",
      name: "Silk Protein Conditioner",
      price: 26.00,
      description: "Smooths frizz and adds shine with natural silk proteins.",
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop",
      category: "conditioner"
    },
    {
      id: "3",
      name: "Keratin Hair Mask Treatment",
      price: 35.00,
      description: "Intensive repair mask for strengthened hair bonds.",
      image: "https://images.unsplash.com/photo-1556228720-19873de3995d?w=600&h=600&fit=crop",
      category: "treatment"
    },
    {
      id: "4",
      name: "Rosemary Scalp Serum",
      price: 29.00,
      description: "Promotes hair growth and scalp health.",
      image: "https://images.unsplash.com/photo-1629198727546-f9e785340eb4?w=600&h=600&fit=crop",
      category: "serum"
    },
    {
      id: "5",
      name: "Bamboo Wide-Tooth Detangler",
      price: 12.00,
      description: "Gentle detangling to prevent breakage.",
      image: "https://images.unsplash.com/photo-1571781926291-28059f04f454?w=600&h=600&fit=crop",
      category: "tools"
    },
    {
      id: "6",
      name: "Heat Protectant Spray",
      price: 18.00,
      description: "Shields hair from heat damage up to 450°F.",
      image: "https://images.unsplash.com/photo-1624456733284-81498b3c678a?w=600&h=600&fit=crop",
      category: "styling"
    },
    {
      id: "7",
      name: "Organic Coconut Hair Oil",
      price: 22.00,
      description: "Pure organic oil for deep hydration.",
      image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?w=600&h=600&fit=crop",
      category: "oil"
    },
    {
      id: "8",
      name: "Volumizing Root Mousse",
      price: 19.50,
      description: "Adds lift and volume without stickiness.",
      image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=600&h=600&fit=crop",
      category: "styling"
    },
    {
      id: "9",
      name: "Curl Defining Cream",
      price: 21.00,
      description: "Enhances natural curls and reduces frizz.",
      image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=600&h=600&fit=crop",
      category: "styling"
    },
    {
      id: "10",
      name: "Dry Shampoo Fresh Volume",
      price: 15.00,
      description: "Refreshes hair instantly between washes.",
      image: "https://images.unsplash.com/photo-1623696144866-1c2583259838?w=600&h=600&fit=crop",
      category: "shampoo"
    },
    {
      id: "11",
      name: "Professional Hair Dryer",
      price: 120.00,
      description: "Salon-grade dryer for fast, smooth results.",
      image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=600&h=600&fit=crop",
      category: "tools"
    },
    {
      id: "12",
      name: "Ceramic Flat Iron",
      price: 85.00,
      description: "Tourmaline ceramic plates for sleek styles.",
      image: "https://images.unsplash.com/photo-1565538426034-726fb51e7371?w=600&h=600&fit=crop",
      category: "tools"
    },
    {
      id: "13",
      name: "Leave-In Conditioner Mist",
      price: 17.00,
      description: "Lightweight hydration for all-day softness.",
      image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&h=600&fit=crop",
      category: "conditioner"
    },
    {
      id: "14",
      name: "Biotin Hair Growth Vitamins",
      price: 30.00,
      description: "Supplements to support healthy hair growth.",
      image: "https://images.unsplash.com/photo-1594499015094-152e75e1176b?w=600&h=600&fit=crop",
      category: "wellness"
    },
    {
      id: "15",
      name: "Microfiber Hair Towel",
      price: 14.00,
      description: "Reduces drying time and prevents frizz.",
      image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=600&fit=crop",
      category: "tools"
    },
    {
      id: "16",
      name: "Mulberry Silk Pillowcase",
      price: 45.00,
      description: "Protects hair from friction while you sleep.",
      image: "https://images.unsplash.com/photo-1579619165681-7d12f45fb196?w=600&h=600&fit=crop",
      category: "accessories"
    },
    {
      id: "17",
      name: "Tea Tree Scalp Scrub",
      price: 23.00,
      description: "Exfoliates and purifies the scalp.",
      image: "https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?w=600&h=600&fit=crop",
      category: "treatment"
    },
    {
      id: "18",
      name: "Strong Hold Hairspray",
      price: 16.50,
      description: "Keeps your style in place all day.",
      image: "https://images.unsplash.com/photo-1597354972744-8848d7065f97?w=600&h=600&fit=crop",
      category: "styling"
    },
    {
      id: "19",
      name: "Root Touch-Up Powder",
      price: 19.00,
      description: "Instantly covers greys and regrowth.",
      image: "https://images.unsplash.com/photo-1616763355613-2d12521c7d3d?w=600&h=600&fit=crop",
      category: "color"
    },
    {
      id: "20",
      name: "Glossing Shine Spray",
      price: 20.00,
      description: "Adds a brilliant, glossy finish to hair.",
      image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600&h=600&fit=crop",
      category: "styling"
    }
];
