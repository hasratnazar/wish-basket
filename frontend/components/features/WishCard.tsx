"use client";
import { useCart } from "@/context/CartContext";

interface WishProps {
  childName: string;
  wishTitle: string;
  price: number;
  imageUrl: string;
}

export default function WishCard({ childName, wishTitle, price, imageUrl }: WishProps) {
  const { addToCart } = useCart();

  // PKR Formatter: Formats 1500 to Rs 1,500
  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-56 overflow-hidden">
        <img src={imageUrl} alt={wishTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-[#2d5a27]">
          Verified Need
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 leading-tight">{wishTitle}</h3>
            <p className="text-sm text-gray-500 font-medium mt-1">Beneficiary: {childName}</p>
          </div>
          <span className="text-xl font-black text-[#2d5a27] whitespace-nowrap">
            {formatPKR(price)}
          </span>
        </div>

        <button 
          onClick={() => addToCart({ childName, wishTitle, price })}
          className="w-full bg-[#ff7043] text-white font-bold py-4 rounded-xl hover:bg-[#f45d2d] transition-colors flex items-center justify-center gap-2 group"
        >
          Fulfill a Wish 
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
}