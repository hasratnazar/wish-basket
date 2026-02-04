"use client";

import React from "react";
import { useCart } from "@/context/CartContext";
import { Landmark, ArrowRight, Heart, CheckCircle, Trash2 } from "lucide-react"; // Added Trash2

export default function CheckoutPage() {
  const { items, total, removeFromCart } = useCart(); // Added removeFromCart here

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 text-center">
        <div className="bg-white p-12 rounded-[3rem] shadow-sm">
           <Heart className="w-16 h-16 text-gray-200 mb-4 mx-auto" />
           <h2 className="text-2xl font-black text-gray-400">Your basket is empty</h2>
           <p className="text-gray-500 mt-2 mb-8">Go back to the store to select a wish.</p>
           <a href="/#active-wishes" className="bg-[#2d5a27] text-white px-8 py-3 rounded-xl font-bold">
             Browse Wishes
           </a>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: ITEM LIST */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
            <h1 className="text-3xl font-black text-gray-900 mb-6 tracking-tighter text-center md:text-left">
              Fulfill Wishes
            </h1>
            
            <div className="space-y-3 mb-10">
              {items.map((item: any, index: number) => (
                <div 
                  key={item.id || `wish-${index}`} 
                  className="flex justify-between items-center p-5 bg-gray-50 rounded-2xl border border-gray-100 group transition-all hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#2d5a27] rounded-full" />
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-800 text-lg">
                        {item.name || item.title || "Untitled Wish"}
                      </span>
                      <span className="font-black text-[#2d5a27] text-sm md:hidden">
                        PKR {item.price?.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <span className="hidden md:block font-black text-[#2d5a27] text-lg">
                      PKR {item.price?.toLocaleString()}
                    </span>
                    
                    {/* --- REMOVE BUTTON --- */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-2.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      title="Remove from basket"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* BANK DETAILS SECTION (Same as before) */}
            <div className="space-y-4 pt-6 border-t border-gray-100">
              <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                <Landmark className="text-[#2d5a27] w-6 h-6" /> 
                Payment Instructions
              </h2>
              <div className="bg-[#1a1a1a] p-8 rounded-[2rem] text-white font-mono relative overflow-hidden">
                <div className="space-y-3 relative z-10">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-500 text-xs uppercase">Bank</span>
                    <span className="font-bold">Meezan Bank</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-gray-500 text-xs uppercase">Account Title</span>
                    <span className="font-bold">Wish Basket Foundation</span>
                  </div>
                  <div className="flex flex-col gap-1 pt-2">
                    <span className="text-gray-500 text-xs uppercase">IBAN / Account Number</span>
                    <span className="text-[#ffca28] text-lg font-black tracking-wider">
                      PK72MEZN00123456789
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: SUMMARY & CONFIRM */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-50 sticky top-32">
            <h3 className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-2">Order Summary</h3>
            <div className="flex justify-between items-end mb-8">
              <span className="font-black text-gray-900 text-xl">Total Impact</span>
              <span className="text-4xl font-black text-[#2d5a27] tracking-tighter">
                PKR {total.toLocaleString()}
              </span>
            </div>
            
            <button 
              onClick={() => alert("Redirecting to WhatsApp for payment verification...")}
              className="w-full bg-[#ff7043] text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-[#f45d2d] transition-all shadow-lg active:scale-95"
            >
              I Have Paid <ArrowRight />
            </button>
            <p className="text-[10px] text-center mt-6 text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
              Upon clicking, our team will <br/> verify your transaction.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}