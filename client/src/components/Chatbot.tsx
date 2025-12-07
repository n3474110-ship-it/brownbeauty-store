import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/lib/cartContext";
import { products } from "@shared/schema";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const WELCOME_MESSAGE = "Hello! Welcome to BrownBeauty. I'm here to help you with any questions about our luxury hair care products. How can I assist you today?";

export function Chatbot() {
  const { items, getSubtotal, itemCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: WELCOME_MESSAGE,
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("cart") || lowerMessage.includes("my order") || lowerMessage.includes("what's in")) {
      if (itemCount === 0) {
        return "Your cart is currently empty. Would you like me to recommend some products? We have amazing options for different hair types!";
      }
      const cartSummary = items.map(item => `${item.product.name} (x${item.quantity})`).join(", ");
      return `You have ${itemCount} item${itemCount > 1 ? 's' : ''} in your cart: ${cartSummary}. Your subtotal is $${getSubtotal().toFixed(2)}. Would you like to proceed to checkout?`;
    }

    if (lowerMessage.includes("recommend") || lowerMessage.includes("suggest") || lowerMessage.includes("what should")) {
      if (itemCount > 0) {
        const inCart = items.map(i => i.product.id);
        const notInCart = products.filter(p => !inCart.includes(p.id));
        if (notInCart.length > 0) {
          const suggestion = notInCart[0];
          return `Based on your cart, I'd recommend adding our ${suggestion.name} ($${suggestion.price.toFixed(2)}) - ${suggestion.description}`;
        }
      }
      return "For a complete hair care routine, I recommend starting with our Argan Oil Shampoo ($24) and Silk Protein Conditioner ($26). For extra treatment, the Keratin Hair Mask ($35) works wonders!";
    }

    if (lowerMessage.includes("shipping") || lowerMessage.includes("delivery")) {
      return "We ship within 2-3 business days. Free shipping is available on orders over $50! Your order will be carefully packaged to ensure safe delivery.";
    }

    if (lowerMessage.includes("dry hair") || lowerMessage.includes("dry")) {
      return "For dry hair, we recommend the Argan Oil Rejuvenating Shampoo ($24) and Keratin Hair Mask Treatment ($35). These products are formulated to restore moisture and shine. The argan oil deeply nourishes while the keratin strengthens!";
    }

    if (lowerMessage.includes("refund") || lowerMessage.includes("return")) {
      return "You can request a refund within 30 days of purchase. Simply contact our support team at support@brownbeauty.com with your order number and we'll process it promptly.";
    }

    if (lowerMessage.includes("damaged") || lowerMessage.includes("damage") || lowerMessage.includes("broken")) {
      return "For damaged hair, we suggest our Keratin Hair Mask Treatment ($35) and Silk Protein Conditioner ($26). Use them together 2-3 times a week for best results! The keratin will help rebuild hair structure.";
    }

    if (lowerMessage.includes("scalp") || lowerMessage.includes("growth") || lowerMessage.includes("hair loss")) {
      return "Our Rosemary Scalp Serum ($29) is perfect for promoting healthy scalp and hair growth. It's made with natural rosemary extract known for stimulating circulation and encouraging growth.";
    }

    if (lowerMessage.includes("heat") || lowerMessage.includes("styling") || lowerMessage.includes("straighten") || lowerMessage.includes("curl")) {
      return "Our Heat Protectant Spray ($18) is essential for styling! It shields hair from heat damage up to 450°F while adding beautiful shine. Use it before any heat styling for protected, glossy hair.";
    }

    if (lowerMessage.includes("comb") || lowerMessage.includes("brush") || lowerMessage.includes("detangle") || lowerMessage.includes("tangle")) {
      return "Our Bamboo Wide-Tooth Detangler ($12) is eco-friendly and perfect for gentle detangling without breakage. Start from the ends and work your way up for best results!";
    }

    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("how much") || lowerMessage.includes("expensive")) {
      return `Our products range from $12 to $35. Here's our full lineup: Bamboo Detangler ($12), Heat Protectant ($18), Shampoo ($24), Conditioner ($26), Scalp Serum ($29), and Keratin Mask ($35). ${itemCount > 0 ? `Your current cart total is $${getSubtotal().toFixed(2)}.` : ''}`;
    }

    if (lowerMessage.includes("all products") || lowerMessage.includes("what do you sell") || lowerMessage.includes("product list")) {
      return "We offer 6 luxury hair care products: Argan Oil Shampoo ($24), Silk Protein Conditioner ($26), Keratin Hair Mask ($35), Rosemary Scalp Serum ($29), Bamboo Detangler ($12), and Heat Protectant Spray ($18). What would you like to know more about?";
    }

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      return `Hello! ${itemCount > 0 ? `I see you have ${itemCount} item${itemCount > 1 ? 's' : ''} in your cart. ` : ''}How can I help you find the perfect hair care products today?`;
    }

    if (lowerMessage.includes("thank")) {
      return "You're welcome! Is there anything else I can help you with? Feel free to ask about any of our products or your order.";
    }

    if (lowerMessage.includes("checkout") || lowerMessage.includes("buy") || lowerMessage.includes("purchase")) {
      if (itemCount === 0) {
        return "Your cart is empty! Browse our collection and add some products first. Would you like me to recommend something based on your hair needs?";
      }
      return `Great! You have ${itemCount} item${itemCount > 1 ? 's' : ''} totaling $${getSubtotal().toFixed(2)}. Click the cart icon or go to checkout to complete your purchase. We accept all major payment methods!`;
    }

    return "I'm here to help with product recommendations, shipping info, refunds, and hair care tips! You can ask me about dry hair, damaged hair, scalp health, styling tips, or what's in your cart. For other inquiries, reach us at support@brownbeauty.com.";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: inputValue,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    setTimeout(() => {
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        text: getBotResponse(inputValue),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 800);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-latte-mocha text-latte-gold shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-latte-gold hover:text-latte-mocha hover:scale-105"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        data-testid="button-chatbot-toggle"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>

      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 w-[320px] md:w-[400px] h-[450px] md:h-[500px] bg-latte-offwhite rounded-lg shadow-2xl flex flex-col overflow-hidden border border-latte-beige"
          data-testid="chatbot-window"
        >
          <div className="bg-latte-mocha text-latte-offwhite p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-latte-gold flex items-center justify-center">
              <MessageCircle className="h-5 w-5 text-latte-mocha" />
            </div>
            <div>
              <h3 
                className="font-display text-base font-semibold"
                data-testid="chatbot-title"
              >
                BrownBeauty Support
              </h3>
              <p className="text-xs text-latte-offwhite/70">
                We typically reply instantly
              </p>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                  data-testid={`chat-message-${message.id}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-lg ${
                      message.isBot
                        ? "bg-latte-beige text-latte-mocha"
                        : "bg-latte-mocha text-latte-offwhite"
                    }`}
                  >
                    <p className="font-body text-sm leading-relaxed">
                      {message.text}
                    </p>
                    <span
                      className={`text-xs mt-1 block ${
                        message.isBot
                          ? "text-latte-mocha/50"
                          : "text-latte-offwhite/50"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-latte-beige">
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 bg-latte-beige border-0 rounded-full text-sm placeholder:text-latte-mocha/50 focus-visible:ring-latte-gold"
                data-testid="input-chat-message"
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                size="icon"
                className="rounded-full bg-latte-mocha text-latte-gold hover:bg-latte-gold hover:text-latte-mocha disabled:opacity-50"
                data-testid="button-send-message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
