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
export const products: Product[] = [
  {
    id: "1",
    name: "Argan Oil Rejuvenating Shampoo",
    price: 24.00,
    description: "Luxurious shampoo infused with pure Moroccan argan oil to restore shine and strength to damaged hair.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&h=600&fit=crop",
    category: "shampoo"
  },
  {
    id: "2",
    name: "Silk Protein Conditioner",
    price: 26.00,
    description: "Deep conditioning treatment enriched with silk proteins for incredibly soft, manageable hair.",
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&h=600&fit=crop",
    category: "conditioner"
  },
  {
    id: "3",
    name: "Keratin Hair Mask Treatment",
    price: 35.00,
    description: "Intensive repair mask with keratin complex to strengthen and restore severely damaged hair.",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop",
    category: "treatment"
  },
  {
    id: "4",
    name: "Rosemary Scalp Serum",
    price: 29.00,
    description: "Stimulating scalp treatment with rosemary extract to promote healthy hair growth and scalp health.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600&h=600&fit=crop",
    category: "serum"
  },
  {
    id: "5",
    name: "Bamboo Wide-Tooth Detangler",
    price: 12.00,
    description: "Eco-friendly bamboo comb designed for gentle detangling without breakage or damage.",
    image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=600&h=600&fit=crop",
    category: "tools"
  },
  {
    id: "6",
    name: "Heat Protectant Spray",
    price: 18.00,
    description: "Lightweight protective spray that shields hair from heat damage up to 450°F while adding shine.",
    image: "https://images.unsplash.com/photo-1597354984706-fac992d9306f?w=600&h=600&fit=crop",
    category: "styling"
  }
];
