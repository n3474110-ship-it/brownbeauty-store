import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const WELCOME_MESSAGE = "Hello! Welcome to BrownBeauty. I'm here to help you with any questions about our luxury hair care products. How can I assist you today?";

export default function Chatbot() {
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

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages, isOpen]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("shipping") || lowerMessage.includes("delivery")) {
      return "We ship within 2-3 business days across India. Free shipping is available on orders over ₹2,000! Your order will be carefully packaged.";
    }

    if (lowerMessage.includes("dry hair") || lowerMessage.includes("dry")) {
      return "For dry hair, we recommend the Argan Oil Rejuvenating Shampoo (₹1,999) and Keratin Hair Mask Treatment (₹2,899). These products restore moisture and shine.";
    }

    if (lowerMessage.includes("return") || lowerMessage.includes("refund")) {
      return "You can request a refund within 30 days of purchase. Simply contact our support team at support@brownbeauty.com with your order number.";
    }

    if (lowerMessage.includes("damaged") || lowerMessage.includes("damage")) {
      return "For damaged hair, we suggest our Keratin Hair Mask (₹2,899) and Silk Protein Conditioner (₹2,199). Use them together for best results!";
    }

    if (lowerMessage.includes("growth") || lowerMessage.includes("loss")) {
      return "Our Rosemary Scalp Serum (₹2,399) is perfect for promoting healthy scalp and hair growth. It stimulates circulation effectively.";
    }

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return "Hello! How can I help you find the perfect hair care products today?";
    }

    if (lowerMessage.includes("price") || lowerMessage.includes("cost")) {
      return "Our products range from ₹999 to ₹2,899. You can view the full price list on our 'Shop' page.";
    }

    return "I'm here to help with product recommendations, shipping info, and hair care tips! You can ask me about dry hair, damaged hair, or shipping policies. For specific order issues, please email support@brownbeauty.com.";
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

    // Simulate Bot typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        text: getBotResponse(userMessage.text),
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
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#4A3B32] text-[#D4A373] shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-[#D4A373] hover:text-[#4A3B32] hover:scale-105"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[320px] md:w-[380px] h-[500px] bg-[#FAFAFA] rounded-xl shadow-2xl flex flex-col overflow-hidden border border-[#F5E6D3] animate-in slide-in-from-bottom-5 fade-in duration-300">

          {/* Header */}
          <div className="bg-[#4A3B32] text-white p-4 flex items-center gap-3 shadow-md">
            <div className="w-10 h-10 rounded-full bg-[#D4A373] flex items-center justify-center shadow-inner">
              <MessageCircle className="h-5 w-5 text-[#4A3B32]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold">BrownBeauty AI</h3>
              <p className="text-xs text-white/80">Online • Replies instantly</p>
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4 bg-white" ref={scrollRef}>
            <div className="space-y-4 pb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      message.isBot
                        ? "bg-[#F5E6D3] text-[#4A3B32] rounded-tl-none"
                        : "bg-[#4A3B32] text-white rounded-tr-none"
                    }`}
                  >
                    <p>{message.text}</p>
                    <span className={`text-[10px] mt-1 block opacity-60 ${message.isBot ? "text-[#4A3B32]" : "text-white"}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-[#F5E6D3]">
            <div className="flex gap-2 items-center">
              <Input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message..."
                className="flex-1 bg-[#FAFAFA] border-[#E5E5E5] rounded-full text-sm focus-visible:ring-[#D4A373]"
              />
              <Button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                size="icon"
                className="rounded-full bg-[#4A3B32] text-[#D4A373] hover:bg-[#3E3129] disabled:opacity-50 w-10 h-10 shrink-0"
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