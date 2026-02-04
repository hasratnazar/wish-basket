import HowItWorks from "@/components/features/HowItWorks";
import { CheckCircle, ShoppingCart, Package, MapPin } from "lucide-react";
export default function HowItWorksPage() {
  const journey = [
    {
      step: "Step 1: Need Verification",
      icon: <CheckCircle className="text-[#2d5a27] w-10 h-10" />,
      color: "border-[#2d5a27]",
      details: [
        "Age range and general interests (no identifying information)",
        "Specific items needed (education, winter care, or joy & play)",
        "Verification from orphanage management",
        "Appropriateness check by our team"
      ],
      footer: "We create AI-generated avatars and illustrated stories to protect child privacy and dignity."
    },
    {
      step: "Step 2: Your Purchase",
      icon: <ShoppingCart className="text-[#ff7043] w-10 h-10" />,
      color: "border-[#ff7043]",
      details: [
        "See complete transparency breakdown (wholesale cost + social margin + GST)",
        "Guest checkout - no account required",
        "Secure payment via EasyPaisa, JazzCash, or Card",
        "Receive GST-compliant invoice immediately",
        "Get order confirmation with tracking number"
      ],
      footer: "Your payment goes toward purchasing the actual items, operational costs, and government taxes."
    },
    {
      step: "Step 3: Procurement & Delivery",
      icon: <Package className="text-[#ffca28] w-10 h-10" />,
      color: "border-[#ffca28]",
      details: [
        "Source quality items from trusted wholesale vendors",
        "Perform quality control checks on all items",
        "Pack everything beautifully in a sealed gift box",
        "Coordinate delivery with the orphanage",
        "Deliver directly to verified orphanage premises"
      ],
      footer: "Timeline: Most wishes are delivered within 5-7 business days of purchase."
    },
    {
      step: "Step 4: Proof of Delivery",
      icon: <MapPin className="text-[#26a69a] w-10 h-10" />,
      color: "border-[#26a69a]",
      details: [
        "GPS-tagged photo of sealed gift box at orphanage",
        "Exact delivery timestamp",
        "GPS coordinates of delivery location",
        "Order details and GST invoice reference",
        "Orphanage confirmation"
      ],
      footer: "You can share your Joy Receipt on social media to inspire others to give."
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <HowItWorks /> {/* Reuses the summary section you already built */}

      <section className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-black text-center mb-16">The Complete Journey</h2>
        
        <div className="space-y-10">
          {journey.map((item, idx) => (
            <div key={idx} className={`border-2 ${item.color} p-10 rounded-3xl relative overflow-hidden`}>
              <div className="flex gap-6 items-start">
                <div className="mt-1">{item.icon}</div>
                <div>
                  <h3 className="text-2xl font-black mb-6">{item.step}</h3>
                  <p className="text-gray-600 mb-4">Our partner orphanages (like Al-Mustafa Orphanage) submit wish requests for children in their care. Each request includes:</p>
                  <ul className="space-y-3 mb-8">
                    {item.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                        <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-500 italic text-sm border-t pt-6">{item.footer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}