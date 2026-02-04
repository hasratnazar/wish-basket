import { defineQuery } from "next-sanity";
import { client } from "@/sanity/lib/client";
import HowItWorks from "@/components/features/HowItWorks";
import WishCard from "@/components/features/WishCard";
import { 
  ArrowRight, 
  PlayCircle, 
  Heart, 
  ShieldCheck, 
  Users, 
  Briefcase, 
  Globe, 
  Code 
} from "lucide-react";
import Link from "next/link";

// 1. Sanity Query
const WISHES_QUERY = defineQuery(`*[_type == "wish"] | order(_createdAt desc) [0...6] {
  childName,
  wishTitle,
  price,
  "imageUrl": image.asset->url
}`);

export default async function Home() {
  // 2. Fetch Data
  const wishes = await client.fetch(WISHES_QUERY);

  // 3. Team Data
  const team = [
    { name: "Alishba", role: "HR", icon: <Users />, color: "bg-[#2d5a27]" },
    { name: "Hasrat", role: "Operations Director", icon: <Briefcase />, color: "bg-[#ff7043]" },
    { name: "Ghous", role: "Partnership Manager", icon: <Globe />, color: "bg-[#26a69a]" },
    { name: "Eman", role: "Technology Lead", icon: <Code />, color: "bg-[#ffca28]" },
  ];

  return (
    <main className="min-h-screen bg-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-[#2d5a27] py-20 lg:py-32 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#3a7332] skew-x-[-12deg] translate-x-20 hidden lg:block" />
        
        <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Buy a Wish. <br />
              <span className="text-[#ffca28]">Deliver Hope.</span>
            </h1>
            
            <p className="text-white/90 text-lg md:text-xl font-medium max-w-lg mb-10 leading-relaxed">
              Transform lives through transparent, verified gift giving. 
              Every wish fulfilled comes with <span className="text-[#ffca28] font-bold">proof of delivery</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <Link href="#active-wishes" className="bg-[#ff7043] text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-[#f45d2d] transition-all shadow-xl flex items-center justify-center gap-2 hover:scale-105 active:scale-95 w-full sm:w-auto text-center">
                Fulfill a Wish <ArrowRight className="w-5 h-5" />
              </Link>
              
              <Link href="#how-it-works" className="flex items-center gap-2 text-white/80 hover:text-white font-bold px-4 transition-colors group">
                <PlayCircle className="w-6 h-6 text-[#ffca28] group-hover:scale-110 transition-transform" />
                <span>How it Works</span>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/10 relative">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1000" 
                alt="Impact" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS SECTION --- */}
      <section id="how-it-works" className="scroll-mt-20">
        <HowItWorks />
      </section>

      {/* --- MISSION & VALUES SECTION --- */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-center text-gray-900 mb-16 underline decoration-[#ffca28] decoration-4 underline-offset-8">Mission & Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-2 border-[#2d5a27] p-10 rounded-3xl bg-white shadow-sm">
              <Heart className="text-[#ff7043] w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                To revolutionize charitable giving in Pakistan by replacing cash donations 
                with transparent, verified gift delivery that protects child dignity and 
                builds donor trust.
              </p>
            </div>

            <div className="border-2 border-[#26a69a] p-10 rounded-3xl bg-white shadow-sm">
              <ShieldCheck className="text-[#2d5a27] w-12 h-12 mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Values</h3>
              <ul className="space-y-4">
                <li className="text-gray-700 font-medium flex gap-2"><span className="text-[#26a69a]">✔</span> Radical Transparency</li>
                <li className="text-gray-700 font-medium flex gap-2"><span className="text-[#26a69a]">✔</span> Child Dignity Policy</li>
                <li className="text-gray-700 font-medium flex gap-2"><span className="text-[#26a69a]">✔</span> Zero-Cash Delivery</li>
                <li className="text-gray-700 font-medium flex gap-2"><span className="text-[#26a69a]">✔</span> Full Accountability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR TEAM SECTION --- */}
      <section className="py-24 px-6 bg-gray-50/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-4">Our Team</h2>
          <p className="text-gray-500 font-medium mb-16">Dedicated to building trust and transparency</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 transition-all hover:border-[#ffca28]">
                <div className={`${member.color} w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 text-white shadow-lg`}>
                  {member.icon}
                </div>
                <h4 className="text-xl font-black text-gray-900">{member.name}</h4>
                <p className="text-gray-500 text-sm font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TRUSTED PARTNER SECTION --- */}
      <section className="py-24 px-6 text-center bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#26a69a] font-bold uppercase tracking-[0.3em] text-xs mb-8 block">Verified Institutional Partner</span>
          
          <div className="flex flex-col items-center gap-6 mb-8">
            <div className="bg-[#1a237e] p-6 rounded-3xl shadow-2xl transform -rotate-2 hover:rotate-0 transition-transform">
              <Briefcase className="w-12 h-12 text-white" />
            </div>
            <div>
              <h3 className="text-3xl md:text-4xl font-black text-[#1a237e]">
                MyHome Al-Mustafa Boys Orphanage
              </h3>
              <p className="text-gray-500 font-bold mt-2">
                A project of Al-Mustafa Welfare Society — Established 1983
              </p>
            </div>
          </div>

          <p className="text-gray-600 font-medium max-w-3xl mx-auto text-lg leading-relaxed mb-10">
            "Wish Basket is proud to partner with one of Pakistan's most respected welfare organizations. 
            Since 1983, Al-Mustafa has served the community, and through our 'Zero-Cash' delivery model, 
            we ensure every gift reaches the boys at MyHome with 100% accountability."
          </p>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <p className="text-xs text-gray-400 uppercase font-black mb-1">Official Helpline</p>
              <p className="text-[#1a237e] font-bold">021-111-111-297</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <p className="text-xs text-gray-400 uppercase font-black mb-1">Verified Email</p>
              <p className="text-[#1a237e] font-bold text-sm">info@almustafa.pk</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- ACTIVE WISHES SECTION --- */}
      <section id="active-wishes" className="max-w-7xl mx-auto py-24 px-6 scroll-mt-20">
        <div className="mb-12">
          <span className="text-[#ff7043] font-black uppercase tracking-widest text-sm">Verified Needs</span>
          <h2 className="text-5xl font-black text-gray-900 mt-2">Active Wishes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {wishes.map((wish: any, index: number) => (
            <WishCard 
              key={index}
              childName={wish.childName}
              wishTitle={wish.wishTitle}
              price={wish.price}
              imageUrl={wish.imageUrl}
            />
          ))}
        </div>
      </section>

      {/* --- FINAL CTA SECTION --- */}
      <section className="bg-[#2d5a27] py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Ready to Make a Difference?</h2>
          <p className="text-white/80 text-xl font-medium mb-10 leading-relaxed max-w-2xl mx-auto">
            Every wish you fulfill creates a lasting impact. Browse our collection 
            of verified Wish Kits and bring joy to a child today.
          </p>
          <Link href="#active-wishes" className="bg-[#1a237e] text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-[#121858] transition-all flex items-center justify-center gap-2 mx-auto w-fit shadow-2xl">
            Start Fulfilling Wishes <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>

    </main>
  );
}

