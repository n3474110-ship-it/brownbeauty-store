import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { WishlistProvider } from "@/lib/wishlistContext";
import { CartProvider } from "@/lib/cartContext";

import Home from "@/pages/home";
import ProductPage from "@/pages/product";
import FAQ from "@/pages/faq";
import Shipping from "@/pages/shipping";
import Returns from "@/pages/returns";
import Wishlist from "@/pages/wishlist";
import Checkout from "@/pages/checkout";
import Shop from "@/pages/shop";
import Quiz from "@/pages/quiz";

import Header from "@/components/header";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/shop" component={Shop} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/product/:id" component={ProductPage} />
      <Route path="/wishlist" component={Wishlist} />
      <Route path="/checkout" component={Checkout} />
      <Route path="/faq" component={FAQ} />
      <Route path="/shipping" component={Shipping} />
      <Route path="/returns" component={Returns} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <WishlistProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Router />
            </main>
            <Footer />
            <Chatbot />
          </div>
          <Toaster />
        </WishlistProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
