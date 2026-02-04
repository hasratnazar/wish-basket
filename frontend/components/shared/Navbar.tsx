"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBasket, Menu, Heart } from "lucide-react";

export default function Navbar() {
  const { items } = useCart();

  return (
    <nav className="fixed top-0 left-0 w-full h-20 bg-white border-b border-gray-100 z-[100] shadow-sm">
      <div className="max-w-7xl mx-auto h-full px-6 md:px-10 flex justify-between items-center">
        
        {/* --- LOGO SECTION --- */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-[#2d5a27] text-white font-black w-10 h-10 flex items-center justify-center rounded-xl text-xl group-hover:rotate-6 transition-transform">
            WB
          </div>
          <div className="flex flex-col">
            <span className="text-[#2d5a27] text-2xl font-black tracking-tighter leading-none">
              Wish Basket
            </span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              
            </span>
          </div>
        </Link>

        {/* --- NAV LINKS --- */}
        {/* We use "/#id" for home sections and "/path" for separate pages */}
        <div className="hidden md:flex items-center gap-8 text-gray-600 font-bold text-xs uppercase tracking-widest">
          <Link href="/#active-wishes" className="hover:text-[#2d5a27] transition-colors">
            Store
          </Link>
          <Link href="/#how-it-works" className="hover:text-[#2d5a27] transition-colors">
            How It Works
          </Link>
          <Link href="/transparency" className="hover:text-[#2d5a27] transition-colors">
            Transparency
          </Link>
          <Link href="/who-we-are" className="hover:text-[#2d5a27] transition-colors">
            Who We Are
          </Link>
          <Link href="/contact" className="hover:text-[#2d5a27] transition-colors">
            Contact
          </Link>
        </div>

        {/* --- ACTION BUTTONS --- */}
        <div className="flex items-center gap-4">
          <Link 
            href="/checkout" 
            className="bg-[#2d5a27] text-white px-5 py-2.5 rounded-xl font-black text-sm flex items-center gap-3 hover:bg-[#1e3d1a] transition-all shadow-md active:scale-95"
          >
            <ShoppingBasket className="w-5 h-5" />
            <span className="hidden lg:inline">Fulfill a Wish</span>
            
            {/* Cart Counter */}
            <div className="bg-[#ffca28] text-gray-900 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black">
              {items.length}
            </div>
          </Link>

          {/* Mobile Menu Icon (Visual Only for now) */}
          <button className="md:hidden text-gray-900">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}