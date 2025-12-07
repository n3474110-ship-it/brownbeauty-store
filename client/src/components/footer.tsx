import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#4A3B32] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-[#F5E6D3]">Root Rituals</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Authentic Indian hair care with trusted brands like Mamaearth, Forest Essentials, and Kama Ayurveda. Nourish your roots naturally.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-[#D4A373] transition" data-testid="link-instagram"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#D4A373] transition" data-testid="link-facebook"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#D4A373] transition" data-testid="link-twitter"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-[#F5E6D3] mb-6">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/shop"><span className="hover:text-white cursor-pointer transition" data-testid="link-all-products">All Products</span></Link></li>
              <li><Link href="/shop"><span className="hover:text-white cursor-pointer transition" data-testid="link-shampoos">Shampoos</span></Link></li>
              <li><Link href="/shop"><span className="hover:text-white cursor-pointer transition" data-testid="link-oils">Hair Oils</span></Link></li>
              <li><Link href="/shop"><span className="hover:text-white cursor-pointer transition" data-testid="link-treatments">Treatments</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#F5E6D3] mb-6">Customer Care</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/quiz"><span className="hover:text-white cursor-pointer transition" data-testid="link-quiz">Hair Quiz</span></Link></li>
              <li><Link href="/shipping"><span className="hover:text-white cursor-pointer transition" data-testid="link-shipping">Shipping Policy</span></Link></li>
              <li><Link href="/returns"><span className="hover:text-white cursor-pointer transition" data-testid="link-returns">Returns & Exchanges</span></Link></li>
              <li><Link href="/faq"><span className="hover:text-white cursor-pointer transition" data-testid="link-faq">FAQs</span></Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#F5E6D3] mb-6">Stay Connected</h3>
            <div className="space-y-4 text-sm text-gray-300 mb-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-[#D4A373]" />
                <span>NIFT Chennai,<br/>Rajiv Gandhi Salai, Taramani,<br/>Chennai - 600113</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4A373]" />
                <span>+91 8826559659</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4A373]" />
                <span>support@rootrituals.in</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Input placeholder="Enter email" className="bg-[#3E3129] border-none text-white placeholder:text-gray-500 h-10" data-testid="input-newsletter" />
              <Button className="bg-[#D4A373] hover:bg-[#C29462] text-[#4A3B32] font-bold h-10" data-testid="button-subscribe">
                Join
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#3E3129] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs" data-testid="text-copyright">© 2024 Root Rituals. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
