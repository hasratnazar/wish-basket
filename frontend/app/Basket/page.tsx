"use client";

import React from "react";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import { Trash2, ArrowRight, ShoppingBag } from "lucide-react";

export default function BasketPage() {
  const { items, total, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
        <div className="bg-white p-12 rounded-[3rem] shadow-xl text-center max-w-md">
          <div className="bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="text-[#2d5a27] w-10 h-10" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-4">Your Basket is Empty</h1>
          <p className="text-gray-500 mb-8 font-medium">You haven't selected any wishes to fulfill yet.</p>
          <Link href="/" className="inline-block bg-[#2d5a27] text-white px-8 py-4 rounded-2xl font-black hover:bg-[#1e3d1a] transition-all">
            Browse Wishes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-10">
        
        {/* LEFT: ITEM LIST */}
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-4xl font-black text-gray-900 mb-2">Selected Wishes</h1>
          <p className="text-gray-500 font-medium mb-8">Review the wishes you are about to fulfill.</p>
          
          {items.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between group transition-all hover:shadow-md">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 bg-gray-100 rounded-2xl overflow-hidden font-black flex items-center justify-center text-[#2d5a27] text-xs">
                  WISH
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>
                  <p className="text-[#2d5a27] font-black text-lg">PKR {item.price.toLocaleString()}</p>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT: SUMMARY CARD */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-gray-50 sticky top-32">
            <h2 className="text-2xl font-black text-gray-900 mb-6">Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between font-medium text-gray-500">
                <span>Total Wishes</span>
                <span>{items.length}</span>
              </div>
              <div className="pt-4 border-t border-dashed border-gray-200 flex justify-between items-end">
                <span className="font-bold text-gray-900">Total Impact</span>
                <span className="text-3xl font-black text-[#2d5a27]">PKR {total.toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout" className="w-full bg-[#ff7043] text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-[#f45d2d] transition-all shadow-lg shadow-orange-200">
              Go to Checkout <ArrowRight />
            </Link>
            
            <p className="text-[10px] text-center mt-6 text-gray-400 font-bold uppercase tracking-widest leading-tight">
              100% of your donation goes <br/> directly to the child's wish.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}