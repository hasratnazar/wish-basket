import { Instagram, Mail, Phone, MapPin, Heart } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* 1. Brand & Mission */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-[#ffca28] p-2 rounded-lg">
                <Heart className="w-6 h-6 text-gray-900 fill-current" />
              </div>
              <span className="text-2xl font-black tracking-tighter">Wish Basket</span>
            </div>
            <p className="text-gray-400 font-medium leading-relaxed">
              Transforming charitable giving in Pakistan through 100% transparent, 
              verified gift delivery for children in need.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#ffca28]">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link href="/wish-store" className="hover:text-white transition-colors">Wish Store</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/transparency" className="hover:text-white transition-colors">Transparency</Link></li>
              <li><Link href="/who-we-are" className="hover:text-white transition-colors">Who We Are</Link></li>
            </ul>
          </div>

          {/* 3. Connect With Us (Updated) */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-[#ffca28]">Connect With Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400 group">
                <Mail className="w-5 h-5 text-[#26a69a]" />
                <a href="mailto:info@almustafa.pk" className="group-hover:text-white transition-colors">
                  wishbasket@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group">
                <Instagram className="w-5 h-5 text-[#ff7043]" />
                <a 
                  href="https://instagram.com/thewish_basket" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="group-hover:text-white transition-colors"
                >
                  @thewish_basket
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-[#ffca28]" />
                
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Wish Basket. Partnered with MyHome Al-Mustafa Boys Orphanage.
          </p>
          <div className="flex gap-6 text-gray-500 text-sm">
            
          </div>
        </div>
      </div>
    </footer>
  );
}