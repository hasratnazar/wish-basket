"use client";

import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner"; // 1. Import toast

export default function ProductCard() {
  const router = useRouter();
  const { addToCart } = useCart();

  const wish = {
    id: "football-hasrat-1",
    name: "Football for Hasrat",
    price: 2000,
  };

  const handleFulfill = () => {
    // Add to cart logic
    addToCart(wish);

    // 2. Fire the global toast
    toast.success(`${wish.name} added to your basket!`, {
      description: "Redirecting you to checkout...",
      duration: 2000,
    });

    // Redirect after a short delay
    setTimeout(() => {
      router.push("/checkout");
    }, 1500);
  };

  return (
    <button onClick={handleFulfill} className="...">
      Fulfill a Wish →
    </button>
  );
}