# BrownBeauty Luxury E-Commerce

## Overview

BrownBeauty is a luxury e-commerce platform specializing in premium hair care products. The application features a sophisticated product catalog, shopping cart functionality with local storage persistence, integrated payment processing via Razorpay, and an AI-powered customer support chatbot. The design follows a refined "Latte" aesthetic with a carefully curated color palette and typography system inspired by high-end beauty retailers like Sephora and Glossier.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with the following pages:
- Home page with hero section and product grid
- Checkout page with order form
- Success page for post-purchase confirmation
- 404 Not Found page

**State Management**:
- React Context API for cart state management (`CartProvider`)
- TanStack React Query (v5) for server state management and API data fetching
- Local Storage for cart persistence across sessions

**UI Component Library**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling. The component library uses the "new-york" style variant with custom theming.

**Design System**:
- **Color Palette**: Off-White (#FAFAFA), Latte Beige (#F5E6D3), Dark Mocha (#4A3B32), and Gold (#D4A373)
- **Typography**: Playfair Display for headings (luxury serif), Inter for body text
- **Layout**: Responsive design with max-width containers (max-w-7xl) and consistent spacing units

**Key Features**:
- Shopping cart drawer with slide-in animation from the right
- Real-time cart item count and subtotal calculations
- Product cards with hover effects and "Add to Cart" functionality
- AI chatbot widget with floating button in bottom-right corner
- Responsive navigation header with mobile menu support

### Backend Architecture

**Framework**: Express.js running on Node.js with TypeScript.

**API Structure**: RESTful API with the following endpoints:
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve single product by ID
- `POST /api/orders` - Create new order with server-side price validation

**Storage Strategy**: In-memory storage implementation (`MemStorage` class) for development. The storage interface (`IStorage`) is designed to be easily swappable with database implementations.

**Session Management**: The application is configured to use `connect-pg-simple` for PostgreSQL-based session storage, though currently using in-memory storage for products and orders.

**Data Validation**: Zod schemas for runtime type validation on both client and server, with `drizzle-zod` integration for database schema validation.

**Build Process**: Custom esbuild configuration for server bundling with dependency allowlisting to reduce cold start times. Client built separately using Vite.

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL with the following setup:
- Schema location: `shared/schema.ts`
- Migrations directory: `./migrations`
- Database credentials provided via `DATABASE_URL` environment variable

**Database Schema**:
- Users table with UUID primary keys, username, and password fields
- Product interface defining hair care product structure
- Order interface tracking customer information, items, pricing, and payment status

**Product Catalog**: Static product array containing six luxury hair care items:
1. Argan Oil Rejuvenating Shampoo ($24.00)
2. Silk Protein Conditioner ($26.00)
3. Keratin Hair Mask Treatment ($35.00)
4. Rosemary Scalp Serum ($29.00)
5. Bamboo Wide-Tooth Detangler ($12.00)
6. Heat Protectant Spray ($18.00)

Each product includes high-quality Unsplash imagery related to hair/spa aesthetics.

**Cart Persistence**: Client-side storage using browser LocalStorage with the key `brownbeauty_cart`, ensuring cart contents persist across page refreshes and browser sessions.

### External Dependencies

**Payment Processing**: 
- Razorpay integration for checkout functionality
- Test mode configuration using dummy API keys (e.g., `rzp_test_1DP5mmOlF5G5ag`)
- Payment popup triggered on checkout page "Pay Now" button
- Order completion flow clears cart and redirects to success page upon payment confirmation

**Image CDN**: Unsplash API for product and hero section imagery, providing high-quality luxury spa and hair care lifestyle photos.

**Third-Party Libraries**:
- Radix UI for accessible component primitives (dialogs, popovers, dropdowns, etc.)
- TanStack React Query for data fetching and caching
- React Hook Form with Zod resolver for form validation
- Embla Carousel for potential product carousels
- Class Variance Authority (CVA) for component variant management
- Tailwind CSS with PostCSS for styling

**Development Tools**:
- Replit-specific plugins for runtime error overlay, cartographer, and dev banner (development environment only)
- TSX for TypeScript execution in development
- Drizzle Kit for database migrations

**Chatbot Logic**: Simple rule-based customer support bot with predefined responses for common queries:
- Shipping information
- Hair type recommendations
- Refund policy
- Cart inquiry
- Default fallback to email support

**Shipping and Tax Calculation**:
- Fixed shipping cost: $5.00
- Tax rate: 8% of subtotal
- Server-side validation ensures pricing integrity during order creation