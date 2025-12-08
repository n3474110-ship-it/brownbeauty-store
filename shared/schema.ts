import { pgTable, text, varchar } from "drizzle-orm/pg-core";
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

// 4. REAL INDIAN PRODUCTS (Removed Dabur, Loreal, Dove Mask)
export const products: Product[] = [
  // --- SHAMPOOS ---
  {
    id: "1",
    name: "Mamaearth Onion Shampoo",
    price: 349,
    description: "Hair fall control with Onion Oil & Plant Keratin. Reduces hair fall and strengthens roots.",
    image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo",
    hairType: "All Types",
    concern: "Hair Fall",
    rating: 4.2,
    isBestseller: true,
    isNew: false,
    ingredients: "Onion Oil, Plant Keratin, Wheat Amino Acids",
    benefits: "Reduces Hair Fall, Strengthens Hair",
    directions: "Gently massage into wet scalp and hair. Rinse thoroughly."
  },
  {
    id: "2",
    name: "Forest Essentials Bhringraj Cleanser",
    price: 1575,
    description: "Ayurvedic cleanser that controls hair thinning and breakage while promoting regrowth.",
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo",
    hairType: "Thinning",
    concern: "Hair Fall",
    rating: 4.8,
    isBestseller: false,
    isNew: false,
    ingredients: "Bhringraj, Shikakai, Reetha",
    benefits: "Controls hair thinning, breakage and promotes regrowth",
    directions: "Use a small amount on wet hair. Lather and rinse."
  },
  {
    id: "3",
    name: "Bare Anatomy Anti-Dandruff Shampoo",
    price: 499,
    description: "Powered by Salicylic Acid & Biotin to clear dandruff and soothe itchy scalp.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=600&q=80", 
    category: "Shampoo",
    hairType: "Oily/Dandruff",
    concern: "Dandruff",
    rating: 4.4,
    isBestseller: true,
    isNew: true,
    ingredients: "Salicylic Acid, Biotin",
    benefits: "Removes dandruff, clears buildup",
    directions: "Massage into scalp for 2 mins. Rinse well."
  },
  {
    id: "4",
    name: "Love Beauty & Planet Argan & Lavender",
    price: 650,
    description: "Calm your frizz for hair that's oh-so-smooth. Made with organic Argan Oil.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80",
    category: "Shampoo",
    hairType: "Frizzy/Dry",
    concern: "Frizz",
    rating: 4.5,
    isBestseller: false,
    isNew: false,
    ingredients: "Argan Oil, French Lavender",
    benefits: "Smooths frizz, adds shine",
    directions: "Apply to wet hair, lather, and rinse."
  },

  // --- OILS ---
  {
    id: "6",
    name: "Kama Ayurveda Bringadi Intensive Treatment",
    price: 1295,
    description: "An all-in-one ayurvedic treatment for hair loss, premature graying, and dandruff.",
    image: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?auto=format&fit=crop&w=600&q=80", 
    category: "Hair Oil",
    hairType: "Damaged",
    concern: "Hair Fall",
    rating: 4.9,
    isBestseller: true,
    isNew: false,
    ingredients: "Bhringraj, Amla, Indigo",
    benefits: "Prevents hair loss, dandruff, and graying",
    directions: "Gently massage into hair. Wash off after 30 mins."
  },
  {
    id: "7",
    name: "Parachute Advanced Aloe Vera Oil",
    price: 180,
    description: "Light coconut oil enriched with Aloe Vera for soft, frizz-free hair.",
    image: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=600&q=80",
    category: "Hair Oil",
    hairType: "Dry",
    concern: "Dryness",
    rating: 4.3,
    isBestseller: false,
    isNew: false,
    ingredients: "Coconut Oil, Aloe Vera",
    benefits: "Deep nourishment, light feel",
    directions: "Apply before wash or as a serum after wash."
  },

  // --- CONDITIONERS & MASKS ---
  {
    id: "8",
    name: "Dove Hair Fall Rescue Conditioner",
    price: 210,
    description: "Fortifying conditioner that reduces hair fall by up to 98%.",
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=600&q=80",
    category: "Conditioner",
    hairType: "Weak",
    concern: "Hair Fall",
    rating: 4.4,
    isBestseller: false,
    isNew: false,
    ingredients: "Nutri-Lock Actives",
    benefits: "Deeply nourishes, reduces breakage",
    directions: "Apply to wet hair focusing on ends. Rinse."
  },
  {
    id: "10",
    name: "Matrix Opti.Care Smooth Straight Mask",
    price: 750,
    description: "Professional shea butter mask for chemically straightened or rebellious hair.",
    image: "https://images.unsplash.com/photo-1631730486784-5456119f69ae?auto=format&fit=crop&w=600&q=80", 
    category: "Treatment",
    hairType: "Frizzy/Treated",
    concern: "Frizz",
    rating: 4.6,
    isBestseller: true,
    isNew: false,
    ingredients: "Shea Butter",
    benefits: "Tames frizz, maintains straight hair",
    directions: "Use weekly instead of conditioner."
  },

  // --- STYLING & SERUMS ---
  {
    id: "11",
    name: "Streax Walnut Serum",
    price: 240,
    description: "Instant shine and smoothness with Walnut oil.",
    image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=600&q=80", 
    category: "Serum",
    hairType: "Frizzy",
    concern: "Frizz",
    rating: 4.3,
    isBestseller: true,
    isNew: false,
    ingredients: "Walnut Oil, Vitamin E",
    benefits: "Instant Shine, Heat Protection",
    directions: "Apply a few drops to damp hair."
  },
  {
    id: "12",
    name: "Livon Styling Serum",
    price: 275,
    description: "Salon finish at home. Detangles and adds a gloss boost.",
    image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=600&q=80",
    category: "Styling",
    hairType: "All Types",
    concern: "Styling",
    rating: 4.3,
    isBestseller: false,
    isNew: false,
    ingredients: "Vitamin E, Argan Oil",
    benefits: "Cut down frizz, ease detangling",
    directions: "Apply to damp hair before blow drying."
  },
  {
    id: "13",
    name: "Ashba Botanics Curl Defining Gel",
    price: 1199,
    description: "India's first curly hair brand. Defines curls without the crunch.",
    image: "https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=600&q=80",
    category: "Styling",
    hairType: "Curly",
    concern: "Curl Definition",
    rating: 4.9,
    isBestseller: true,
    isNew: true,
    ingredients: "Flaxseed Extract",
    benefits: "Medium hold, humidity protection",
    directions: "Glaze over soaking wet curls and scrunch."
  },
  {
    id: "14",
    name: "Arata Hair Gel",
    price: 599,
    description: "Organic flaxseed hair gel for strong hold without damage.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "Styling",
    hairType: "Curly/Wavy",
    concern: "Styling",
    rating: 4.4,
    isBestseller: false,
    isNew: false,
    ingredients: "Flaxseed Extract",
    benefits: "Strong hold, no flaking",
    directions: "Apply to wet or dry hair to style."
  },

  // --- SPECIALTY ---
  {
    id: "15",
    name: "Alps Goodness Rosemary Water",
    price: 225,
    description: "100% pure Rosemary water spray to stimulate hair follicles.",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80",
    category: "Treatment",
    hairType: "Thinning",
    concern: "Hair Growth",
    rating: 4.1,
    isBestseller: true,
    isNew: true,
    ingredients: "Rosemary Water",
    benefits: "Stimulates growth, reduces dandruff",
    directions: "Spray directly onto scalp and massage."
  },
  {
    id: "17",
    name: "Scalpe Pro Anti-Dandruff Shampoo",
    price: 290,
    description: "Medicated shampoo for stubborn dandruff and scalp itch.",
    image: "https://images.unsplash.com/photo-1557827983-012eb6ea8dc1?auto=format&fit=crop&w=600&q=80",
    category: "Shampoo",
    hairType: "Dandruff",
    concern: "Dandruff",
    rating: 4.7,
    isBestseller: false,
    isNew: false,
    ingredients: "Climbazole, ZPTO",
    benefits: "Removes dandruff, stops itching",
    directions: "Use twice a week. Massage and rinse."
  },
  {
    id: "18",
    name: "BBlunt Heat Protection Mist",
    price: 450,
    description: "Prep your hair before styling. Protects up to 230°C.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    category: "Styling",
    hairType: "All Types",
    concern: "Protection",
    rating: 4.5,
    isBestseller: true,
    isNew: false,
    ingredients: "Grapeseed Oil, Provitamin B5",
    benefits: "Heat protection, frizz control",
    directions: "Spray generously on damp hair."
  }
];
