"use client";
import React from "react";
import { CartProvider } from "@/app/context/CartContext";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/StickyFooter";

// This component ONLY handles the Provider
export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <ClientLayoutContent>
        {children}
      </ClientLayoutContent>
    </CartProvider>
  );
}

// This component safely uses the Navbar because it is now a CHILD of CartProvider
function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}