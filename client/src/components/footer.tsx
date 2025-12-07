import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#4A3B32] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand Info */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-[#F5E6D3]">BrownBeauty</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Luxury organic hair care crafted with natural ingredients for radiant, healthy hair. Experience the difference of nature.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-[#D4A373] transition"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#D4A373] transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#D4A373] transition"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-bold text-[#F5E6D3] mb-6">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/"><span className="hover:text-white cursor-pointer transition">All Products</span></Link></li>
              <li><Link href="/"><span className="hover:text-white cursor-pointer transition">Shampoos</span></Link></li>
              <li><Link href="/"><span className="hover:text-white cursor-pointer transition">Conditioners</span></Link></li>
              <li><Link href="/"><span className="hover:text-white cursor-pointer transition">Treatments</span></Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-bold text-[#F5E6D3] mb-6">Customer Care</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/shipping"><span className="hover:text-white cursor-pointer transition">Shipping Policy</span></Link></li>
              <li><Link href="/returns"><span className="hover:text-white cursor-pointer transition">Returns & Exchanges</span></Link></li>
              <li><Link href="/faq"><span className="hover:text-white cursor-pointer transition">FAQs</span></Link></li>
              <li><span className="hover:text-white cursor-pointer transition">Track Order</span></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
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
                <span>support@brownbeauty.com</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Input placeholder="Enter email" className="bg-[#3E3129] border-none text-white placeholder:text-gray-500 h-10" />
              <Button className="bg-[#D4A373] hover:bg-[#C29462] text-[#4A3B32] font-bold h-10">
                Join
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#3E3129] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">© 2024 BrownBeauty. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}