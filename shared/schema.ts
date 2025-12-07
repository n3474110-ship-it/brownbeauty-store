import { pgTable, text, serial, integer, boolean, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";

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

export const checkoutFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(10, "Please enter a complete address"),
});

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>;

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

export interface QuizAnswers {
  hairType: string;
  concern: string;
  texture: string;
  routine: string;
}

export const products: Product[] = [
  { 
    id: "1", 
    name: "Mamaearth Onion Shampoo", 
    price: 349, 
    description: "Hair fall control with Onion Oil & Plant Keratin.", 
    image: "https://images.unsplash.com/photo-1629198727546-f9e785340eb4?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo", 
    hairType: "All Types", 
    concern: "Hair Fall", 
    rating: 4.2, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Onion Oil, Plant Keratin", 
    benefits: "Reduces hair fall, strengthens roots", 
    directions: "Apply to wet hair, massage, rinse thoroughly." 
  },
  { 
    id: "2", 
    name: "Forest Essentials Bhringraj Cleanser", 
    price: 1575, 
    description: "Ayurvedic cleanser for hair thinning.", 
    image: "https://images.unsplash.com/photo-1556228720-19873de3995d?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo", 
    hairType: "Thinning", 
    concern: "Hair Fall", 
    rating: 4.8, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Bhringraj, Shikakai", 
    benefits: "Promotes hair growth, reduces thinning", 
    directions: "Massage into scalp, leave for 2 mins, rinse." 
  },
  { 
    id: "3", 
    name: "Bare Anatomy Anti-Dandruff Shampoo", 
    price: 499, 
    description: "With Salicylic Acid & Biotin.", 
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo", 
    hairType: "Oily/Dandruff", 
    concern: "Dandruff", 
    rating: 4.4, 
    isBestseller: true, 
    isNew: true, 
    ingredients: "Salicylic Acid, Biotin", 
    benefits: "Clears dandruff, soothes scalp", 
    directions: "Apply to wet scalp, massage gently, rinse." 
  },
  { 
    id: "4", 
    name: "Love Beauty & Planet Argan", 
    price: 650, 
    description: "Calm your frizz with organic Argan Oil.", 
    image: "https://images.unsplash.com/photo-1585232561307-3f8035252835?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo", 
    hairType: "Frizzy/Dry", 
    concern: "Frizz", 
    rating: 4.5, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Argan Oil, Lavender", 
    benefits: "Smooths frizz, adds shine", 
    directions: "Lather on wet hair, rinse with lukewarm water." 
  },
  { 
    id: "5", 
    name: "Dabur Amla Hair Oil", 
    price: 265, 
    description: "Trusted secret for strong hair.", 
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80", 
    category: "Hair Oil", 
    hairType: "All Types", 
    concern: "Strength", 
    rating: 4.5, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Amla, Veg Oil", 
    benefits: "Strong, dark hair", 
    directions: "Massage into scalp, leave overnight." 
  },
  { 
    id: "6", 
    name: "Kama Ayurveda Bringadi", 
    price: 1295, 
    description: "Intensive ayurvedic treatment.", 
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80", 
    category: "Hair Oil", 
    hairType: "Damaged", 
    concern: "Hair Fall", 
    rating: 4.9, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Bhringraj, Indigo", 
    benefits: "Prevents graying, promotes growth", 
    directions: "Apply to scalp, leave for 30 mins, wash." 
  },
  { 
    id: "7", 
    name: "Parachute Aloe Vera Oil", 
    price: 180, 
    description: "Light coconut oil for soft hair.", 
    image: "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80", 
    category: "Hair Oil", 
    hairType: "Dry", 
    concern: "Dryness", 
    rating: 4.3, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Coconut, Aloe", 
    benefits: "Deep nourishment, soft hair", 
    directions: "Massage gently, leave for 1 hour." 
  },
  { 
    id: "8", 
    name: "Dove Hair Fall Rescue", 
    price: 210, 
    description: "Reduces hair fall by 98%.", 
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80", 
    category: "Conditioner", 
    hairType: "Weak", 
    concern: "Hair Fall", 
    rating: 4.4, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Nutri-Lock Actives", 
    benefits: "Reduces breakage, strengthens", 
    directions: "Apply after shampoo, leave 2 mins, rinse." 
  },
  { 
    id: "9", 
    name: "Dove Deep Repair Mask", 
    price: 380, 
    description: "Intensive repair in 5 mins.", 
    image: "https://images.unsplash.com/photo-1556228720-19873de3995d?auto=format&fit=crop&w=600&q=80", 
    category: "Treatment", 
    hairType: "Damaged", 
    concern: "Damage Repair", 
    rating: 4.7, 
    isBestseller: false, 
    isNew: true, 
    ingredients: "Keratin Actives", 
    benefits: "Reconstructs hair, adds shine", 
    directions: "Apply to damp hair, wait 5 mins, rinse." 
  },
  { 
    id: "10", 
    name: "Matrix Opti.Care Mask", 
    price: 750, 
    description: "For chemically straightened hair.", 
    image: "https://images.unsplash.com/photo-1556228720-19873de3995d?auto=format&fit=crop&w=600&q=80", 
    category: "Treatment", 
    hairType: "Frizzy/Treated", 
    concern: "Frizz", 
    rating: 4.6, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Shea Butter", 
    benefits: "Tames frizz, smooth finish", 
    directions: "Use weekly after shampoo." 
  },
  { 
    id: "11", 
    name: "Streax Walnut Serum", 
    price: 240, 
    description: "Instant shine with Walnut oil.", 
    image: "https://images.unsplash.com/photo-1624456733284-81498b3c678a?auto=format&fit=crop&w=600&q=80", 
    category: "Serum", 
    hairType: "Frizzy", 
    concern: "Frizz", 
    rating: 4.3, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Walnut Oil", 
    benefits: "Instant Shine, frizz control", 
    directions: "Apply to damp hair ends." 
  },
  { 
    id: "12", 
    name: "Livon Styling Serum", 
    price: 275, 
    description: "Salon finish at home.", 
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?auto=format&fit=crop&w=600&q=80", 
    category: "Styling", 
    hairType: "All Types", 
    concern: "Styling", 
    rating: 4.3, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Vitamin E", 
    benefits: "Easy detangling, smooth styling", 
    directions: "Apply before drying or styling." 
  },
  { 
    id: "13", 
    name: "Ashba Botanics Curl Gel", 
    price: 1199, 
    description: "Defines curls without crunch.", 
    image: "https://images.unsplash.com/photo-1586232702178-f044c5f4d4b7?auto=format&fit=crop&w=600&q=80", 
    category: "Styling", 
    hairType: "Curly", 
    concern: "Curl Definition", 
    rating: 4.9, 
    isBestseller: true, 
    isNew: true, 
    ingredients: "Flaxseed", 
    benefits: "Humidity protection, defined curls", 
    directions: "Apply to wet curls, scrunch, air dry." 
  },
  { 
    id: "14", 
    name: "Arata Hair Gel", 
    price: 599, 
    description: "Organic flaxseed strong hold.", 
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=600&q=80", 
    category: "Styling", 
    hairType: "Curly/Wavy", 
    concern: "Styling", 
    rating: 4.4, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Flaxseed", 
    benefits: "Strong hold, natural ingredients", 
    directions: "Apply to wet hair, style as desired." 
  },
  { 
    id: "15", 
    name: "Alps Rosemary Water", 
    price: 225, 
    description: "Stimulate hair follicles.", 
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80", 
    category: "Treatment", 
    hairType: "Thinning", 
    concern: "Hair Growth", 
    rating: 4.1, 
    isBestseller: true, 
    isNew: true, 
    ingredients: "Rosemary Water", 
    benefits: "Stimulates growth, fresh scalp", 
    directions: "Spray on scalp daily, do not rinse." 
  },
  { 
    id: "16", 
    name: "L'Oreal Excellence Creme", 
    price: 650, 
    description: "Triple care colour.", 
    image: "https://images.unsplash.com/photo-1616763355613-2d12521c7d3d?auto=format&fit=crop&w=600&q=80", 
    category: "Color", 
    hairType: "Colored", 
    concern: "Color Protection", 
    rating: 4.6, 
    isBestseller: false, 
    isNew: true, 
    ingredients: "Pro-Keratin", 
    benefits: "Covers greys, vibrant color", 
    directions: "Follow leaflet instructions." 
  },
  { 
    id: "17", 
    name: "Scalpe Pro Anti-Dandruff", 
    price: 290, 
    description: "Medicated shampoo.", 
    image: "https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo", 
    hairType: "Dandruff", 
    concern: "Dandruff", 
    rating: 4.7, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Climbazole", 
    benefits: "Stops itching, removes flakes", 
    directions: "Use twice a week for best results." 
  },
  { 
    id: "18", 
    name: "BBlunt Heat Mist", 
    price: 450, 
    description: "Protects up to 230 degrees C.", 
    image: "https://images.unsplash.com/photo-1624456733284-81498b3c678a?auto=format&fit=crop&w=600&q=80", 
    category: "Styling", 
    hairType: "All Types", 
    concern: "Protection", 
    rating: 4.5, 
    isBestseller: true, 
    isNew: false, 
    ingredients: "Grapeseed Oil", 
    benefits: "Heat protection, adds shine", 
    directions: "Spray on damp hair before styling." 
  },
  { 
    id: "19", 
    name: "Minimalist Bond Repair", 
    price: 499, 
    description: "For bleached/treated hair.", 
    image: "https://images.unsplash.com/photo-1629198727546-f9e785340eb4?auto=format&fit=crop&w=600&q=80", 
    category: "Treatment", 
    hairType: "Damaged", 
    concern: "Damage Repair", 
    rating: 4.8, 
    isBestseller: false, 
    isNew: true, 
    ingredients: "Maleic Acid", 
    benefits: "Repairs bonds, strengthens hair", 
    directions: "Apply to damp hair, leave 10 mins." 
  },
  { 
    id: "20", 
    name: "Vega Paddle Brush", 
    price: 350, 
    description: "Gentle grooming for all hair types.", 
    image: "https://images.unsplash.com/photo-1571781926291-28059f04f454?auto=format&fit=crop&w=600&q=80", 
    category: "Tools", 
    hairType: "All Types", 
    concern: "Styling", 
    rating: 4.6, 
    isBestseller: false, 
    isNew: false, 
    ingredients: "Wood, Nylon", 
    benefits: "Detangles gently, reduces static", 
    directions: "Brush from ends to roots." 
  }
];
