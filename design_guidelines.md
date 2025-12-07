# BrownBeauty Luxury E-Commerce Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from luxury beauty e-commerce sites like Sephora, Glossier, and The Outset, combined with the refined aesthetics of high-end fashion retailers.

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
- Centered content overlay with brand name "BrownBeauty" in Playfair Display
- Tagline: "Luxury Hair Care for Natural Beauty"
- CTA button with blurred background (backdrop-blur-md bg-[#4A3B32]/80)

### Product Grid
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Cards with Latte Beige background, rounded-lg, subtle shadow
- Product image: aspect-square, object-cover, rounded-t-lg
- Product name in Playfair Display
- Price in Gold color, prominent
- "Add to Cart" button: Dark Mocha background with Gold hover state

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
- Clean form inputs with Latte Beige backgrounds, Dark Mocha borders
- Order summary card: Sticky positioning, Latte Beige background
- Line items with product thumbnails
- Breakdown: Subtotal, Shipping ($5.00), Tax, Total in hierarchy
- "Pay Now" button: Large, Dark Mocha, centered

### AI Chatbot Widget
- Floating button: bottom-right (bottom-6 right-6), circular, Dark Mocha with Gold icon
- Chat window: 400px wide, 500px tall, rounded-lg, shadow-2xl
- Messages: User (Dark Mocha background, white text), Bot (Latte Beige background, Dark Mocha text)
- Input field: Latte Beige background, rounded-full

## Images
- **Hero Image**: Luxury spa/hair care setting - woman with healthy hair in natural light, warm tones matching latte palette
- **Product Images** (Unsplash keywords):
  1. Argan oil shampoo bottle on marble surface
  2. Luxury conditioner with silk texture background
  3. Hair mask jar with natural ingredients
  4. Rosemary serum bottle with botanical elements
  5. Bamboo comb on minimalist background
  6. Heat protectant spray in elegant packaging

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