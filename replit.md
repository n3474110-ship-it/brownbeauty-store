# Root Rituals - Authentic Indian Hair Care

## Overview

Root Rituals is an e-commerce platform specializing in authentic Indian hair care products. The application features a curated catalog of products from trusted brands like Mamaearth, Forest Essentials, Kama Ayurveda, and more, all with INR pricing. Key features include a Hair Quiz for personalized recommendations, shopping cart with local storage persistence, integrated payment processing via Razorpay, and an AI-powered customer support chatbot. The design follows a refined "Latte" aesthetic with a carefully curated color palette inspired by luxury beauty retailers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with the following pages:
- Home page with hero section and product grid
- Shop page with filters by category, concern, and hair type
- Quiz page for personalized product recommendations
- Product detail page with tabs for benefits, ingredients, directions, and reviews
- Checkout page with order form
- Wishlist page for saved products
- FAQ, Shipping, and Returns information pages

**State Management**:
- React Context API for cart state management (`CartProvider`) and wishlist (`WishlistProvider`)
- TanStack React Query (v5) for server state management and API data fetching
- Local Storage for cart and wishlist persistence (keys: `rootrituals_cart`, `rootrituals_wishlist`)

**UI Component Library**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling.

**Design System**:
- **Color Palette**: Off-White (#FAFAFA), Latte Beige (#F5E6D3), Dark Mocha (#4A3B32), and Gold (#D4A373)
- **Typography**: Playfair Display for headings (luxury serif), Inter for body text
- **Layout**: Responsive design with max-width containers (max-w-7xl) and consistent spacing units

**Key Features**:
- Hair Quiz with step-by-step questions and personalized product recommendations
- Shopping cart drawer with slide-in animation
- Wishlist functionality with heart icons
- Product filtering by category, concern, and hair type
- AI chatbot widget for customer support
- Responsive navigation header with mobile menu support

### Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: RESTful API with the following endpoints:
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve single product by ID
- `POST /api/orders` - Create new order with server-side price validation

**Storage Strategy**: In-memory storage implementation (`MemStorage` class) for development.

**Data Validation**: Zod schemas for runtime type validation on both client and server.

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL with the following setup:
- Schema location: `shared/schema.ts`
- Migrations directory: `./migrations`
- Database credentials provided via `DATABASE_URL` environment variable

**Product Catalog**: 20 authentic Indian hair care products with INR pricing (₹299 - ₹2,899):
- Categories: Shampoo, Conditioner, Hair Oil, Hair Serum, Hair Mask, Hair Mist
- Brands: Mamaearth, Forest Essentials, Kama Ayurveda, WOW Skin Science, Indulekha, Biotique, Khadi Natural, SoulTree, Juicy Chemistry, Plum

**Cart Persistence**: Client-side storage using browser LocalStorage with the key `rootrituals_cart`, ensuring cart contents persist across page refreshes and browser sessions.

### External Dependencies

**Payment Processing**: 
- Razorpay integration for checkout functionality
- INR currency support
- Test mode configuration
- Order completion flow clears cart and redirects on payment confirmation

**Image CDN**: Unsplash API for product and hero section imagery.

**Third-Party Libraries**:
- Radix UI for accessible component primitives
- TanStack React Query for data fetching and caching
- React Hook Form with Zod resolver for form validation
- Lucide React for icons
- Tailwind CSS with PostCSS for styling

**Chatbot Logic**: Rule-based customer support bot with responses for:
- Product recommendations by concern
- Shipping information (free over ₹1,000)
- Hair Quiz promotion
- Return policy
- Contact support (support@rootrituals.in)

**Shipping and Tax Calculation**:
- Free shipping on orders over ₹1,000
- Standard shipping: ₹99
- Server-side validation ensures pricing integrity during order creation
