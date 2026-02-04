import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/shared/Navbar";
import StickyFooter from "@/components/shared/StickyFooter";
import { Toaster } from "sonner"; // 1. Import the Sonner Toaster

// Initialize the font variable
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wish Basket",
  description: "Fulfill a child's wish",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning> 
      <body className={`${geistSans.variable} antialiased`} suppressHydrationWarning>
        <CartProvider>
          {/* 2. Place the Toaster here. 
              'position="top-center"' makes it highly visible.
              'richColors' ensures success is green and error is red.
          */}
          <Toaster position="top-center" richColors closeButton />
          
          <Navbar />
          <main>{children}</main>
          <StickyFooter />
        </CartProvider>
      </body>
    </html>
  );
}