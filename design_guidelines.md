# Root Rituals E-Commerce Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury beauty e-commerce sites like Sephora, Glossier, and The Outset, combined with the refined aesthetics of authentic Indian hair care brands.

## Color Palette (Strictly Enforced)
- **Base**: Off-White (#FAFAFA) - primary background
- **Accent Background**: Latte Beige (#F5E6D3) - section backgrounds, cards
- **Primary**: Dark Mocha (#4A3B32) - buttons, headings, body text
- **Accent**: Gold (#D4A373) - hover states, icons, decorative elements, links

## Typography System
- **Display/Headings**: 'Playfair Display' (serif, luxury feel)
  - H1: text-5xl md:text-6xl, font-bold
  - H2: text-3xl md:text-4xl, font-semibold
  - H3: text-2xl, font-semibold
- **Body**: 'Inter' (clean, modern)
  - Body: text-base, font-normal
  - Small: text-sm
  - Price tags: text-lg md:text-xl, font-semibold

## Layout & Spacing System
- **Container**: max-w-7xl mx-auto, px-4 md:px-6 lg:px-8
- **Section Spacing**: py-12 md:py-16 lg:py-20
- **Card Padding**: p-6 md:p-8
- **Standard Gaps**: gap-4, gap-6, gap-8 (tailwind units: 4, 6, 8, 12, 16)

## Component Library

### Hero Section
- Full-width hero with luxury spa/hair care lifestyle image from Unsplash
- Centered content overlay with brand name "Root Rituals" in Playfair Display
- Tagline: "Nourish Your Roots Naturally"
- CTA buttons: "Shop Collection" and "Take Hair Quiz"

### Product Grid
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Cards with white background, rounded-xl, subtle shadow
- Product image: aspect-square, object-cover, rounded-t-lg
- Product name in Playfair Display
- Price in INR (₹), prominent
- "Add to Cart" button: Dark Mocha background with Gold hover state

### Hair Quiz
- Step-by-step questions about hair type, concerns, texture, and routine
- Progress bar showing completion percentage
- Option cards with hover states
- Results page with personalized product recommendations
- Add to cart functionality from results

### Shopping Cart Drawer
- Slide-in from right side (translate-x-full to translate-x-0 transition)
- Fixed overlay with backdrop blur
- White background (#FAFAFA), full height
- Cart items with thumbnail images (w-20 h-20)
- Quantity controls: Minimal +/- buttons in Dark Mocha
- Subtotal display in Gold accent
- "Checkout" button: Full-width, Dark Mocha, Gold hover

### Checkout Page
- Two-column layout on desktop: Form (left) + Order Summary (right)
- Clean form inputs with white backgrounds, Dark Mocha borders
- Order summary card: Sticky positioning, white background
- Line items with product thumbnails
- Free shipping on orders over ₹1,000
- "Pay Now" button: Large, Dark Mocha, centered

### AI Chatbot Widget
- Floating button: bottom-right (bottom-6 right-6), circular, Dark Mocha with Gold icon
- Chat window: 400px wide, 500px tall, rounded-lg, shadow-2xl
- Messages: User (Dark Mocha background, white text), Bot (Latte Beige background, Dark Mocha text)
- Input field: Latte Beige background, rounded-full

## Product Catalog
Real Indian hair care products from trusted brands:
- Mamaearth (Onion Hair Oil, BhringAmla Hair Oil, Tea Tree Shampoo)
- Forest Essentials (Bhringraj Shampoo, Japapatti Conditioner)
- Kama Ayurveda (Bringadi Hair Treatment Oil, Kumkumadi Serum)
- WOW Skin Science (Apple Cider Vinegar Shampoo)
- Indulekha (Bringha Hair Oil)
- Biotique (Ocean Kelp Shampoo)
- Khadi Natural (Amla & Bhringraj Shampoo)

## Interactions
- Button hover: Transform to Gold background, smooth transition (transition-all duration-300)
- Product cards: Subtle lift on hover (hover:shadow-lg hover:-translate-y-1)
- Cart drawer: Smooth slide animation (transition-transform duration-300)
- No excessive animations - maintain elegant, refined feel

## Mobile Responsiveness
- Single column product grid on mobile
- Hamburger menu for navigation (Dark Mocha icon)
- Full-width cart drawer on mobile
- Stacked checkout form (single column)
- Chatbot: Smaller dimensions (320px wide, 450px tall) on mobile
