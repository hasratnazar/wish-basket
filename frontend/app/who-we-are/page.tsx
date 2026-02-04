import { Heart, ShieldCheck, Users, Briefcase, Globe, Code } from "lucide-react";

export default function WhoWeAre() {
  const team = [
    { name: "Alishba", role: "Founder & CEO", icon: <Users className="w-8 h-8 text-white" />, color: "bg-[#2d5a27]" },
    { name: "Hasrat", role: "Technical support", icon: <Briefcase className="w-8 h-8 text-white" />, color: "bg-[#ff7043]" },
    { name: "Ghous", role: "IT managery", icon: <Globe className="w-8 h-8 text-white" />, color: "bg-[#26a69a]" },
    { name: "Eman", role: "Social Media lead", icon: <Code className="w-8 h-8 text-white" />, color: "bg-[#ffca28]" },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Banner */}
      <section className="bg-[#2d5a27] py-20 px-6 text-center">
        <h1 className="text-6xl font-black text-white mb-4">Who We Are</h1>
        <p className="text-white/90 text-xl font-medium">Building trust through transparency in social commerce</p>
      </section>

      {/* Our Story Section */}
      <section className="max-w-5xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-black text-center text-gray-900 mb-12">Our Story</h2>
        <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 shadow-sm leading-relaxed text-gray-700 space-y-6">
          <p className="text-xl font-bold text-gray-900">
            Wish Basket was born from a simple question: <span className="text-[#2d5a27]">How can we make charity more transparent and trustworthy?</span>
          </p>
          <p>
            In Pakistan, many people want to help orphaned children but worry about where their donations actually go. Cash donations often lack transparency, and donors rarely see proof that their money reached the intended recipients.
          </p>
          <p>
            We created Wish Basket to solve this problem. Instead of asking for cash, we let you purchase specific, tangible gifts that are delivered directly to verified orphanages. Every wish comes with GPS-tagged photo proof of delivery, so you know exactly where your contribution went.
          </p>
          <p>
            We're not a traditional charity. We're a <span className="font-bold text-gray-900 italic">social commerce platform</span> that operates as a registered business, ensuring legal compliance, transparent pricing, and professional service delivery.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="max-w-7xl mx-auto py-12 px-6 grid md:grid-cols-2 gap-8">
        <div className="border-2 border-[#2d5a27] p-10 rounded-3xl">
          <Heart className="text-[#ff7043] w-12 h-12 mb-6" />
          <h3 className="text-3xl font-black mb-4">Our Mission</h3>
          <p className="text-gray-600">To revolutionize charitable giving in Pakistan by replacing cash donations with transparent, verified gift delivery that protects child dignity and builds donor trust.</p>
        </div>
        <div className="border-2 border-[#26a69a] p-10 rounded-3xl">
          <ShieldCheck className="text-[#2d5a27] w-12 h-12 mb-6" />
          <h3 className="text-3xl font-black mb-4">Our Values</h3>
          <ul className="space-y-3 font-medium">
            <li><span className="font-black text-gray-900">Radical Transparency:</span> Every rupee accounted for</li>
            <li><span className="font-black text-gray-900">Child Dignity:</span> No exploitation, no real photos</li>
            <li><span className="font-black text-gray-900">Zero-Cash Policy:</span> Only physical gifts</li>
            <li><span className="font-black text-gray-900">Legal Compliance:</span> Registered and GST-compliant</li>
          </ul>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto py-24 px-6 text-center">
        <h2 className="text-4xl font-black mb-4">Our Team</h2>
        <p className="text-gray-500 mb-16">A dedicated team committed to building trust and transparency in social commerce</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {team.map((member) => (
            <div key={member.name} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className={`${member.color} w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6`}>
                {member.icon}
              </div>
              <h4 className="text-xl font-black text-gray-900">{member.name}</h4>
              <p className="text-gray-500 text-sm font-medium">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}