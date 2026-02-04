import { Search, ShoppingBag, PackageCheck, MapPin } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      id: "01",
      title: "Verify Need",
      description: "We work with local orphanages to identify specific tangible needs for each child.",
      icon: <Search className="w-8 h-8 text-[#2d5a27]" />,
    },
    {
      id: "02",
      title: "Buy a Wish",
      description: "Select a gift from our store. Your payment covers the exact cost of the item + delivery.",
      icon: <ShoppingBag className="w-8 h-8 text-[#ff7043] font-bold" />,
    },
    {
      id: "03",
      title: "Direct Delivery",
      description: "We procure high-quality items and deliver them directly to the orphanage doors.",
      icon: <PackageCheck className="w-8 h-8 text-[#26a69a]" />,
    },
    {
      id: "04",
      title: "Photo Proof",
      description: "Receive a GPS-tagged 'Joy Receipt' showing your gift being delivered to the child.",
      icon: <MapPin className="w-8 h-8 text-[#ffca28]" />,
    },
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black text-gray-900">How Wish Basket Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="bg-gray-50 p-4 rounded-2xl">
                  {step.icon}
                </div>
                <span className="text-4xl font-black text-gray-100">
                  {step.id}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed font-medium">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}