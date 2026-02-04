import { CheckCircle2, XCircle, ClipboardCheck, Phone, ShieldCheck, PieChart } from "lucide-react";

export default function TransparencyPage() {
  return (
    <main className="min-h-screen bg-white pb-20">
      {/* --- RADICAL TRANSPARENCY BANNER --- */}
      <section className="bg-[#26a69a] py-20 text-center text-white">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Radical Transparency
          </h1>
          <p className="text-xl md:text-2xl font-medium opacity-90">
            Every rupee accounted for. Every gift verified.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-12">
        <div className="grid lg:grid-cols-2 gap-10">
          
          {/* --- LEFT: ZERO-CASH POLICY --- */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 border border-gray-100">
            <div className="flex items-center gap-4 mb-10">
              <div className="bg-orange-100 p-4 rounded-2xl">
                <ClipboardCheck className="w-10 h-10 text-[#ff7043]" />
              </div>
              <h2 className="text-4xl font-black text-gray-900 tracking-tight">Zero-Cash Policy</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-10 mb-12">
              {/* What We Do */}
              <div className="space-y-6">
                <h4 className="flex items-center gap-2 font-black text-[#2d5a27] text-lg uppercase tracking-wider">
                  <CheckCircle2 className="w-6 h-6" /> What We Do
                </h4>
                <ul className="space-y-4 text-gray-600 font-bold">
                  <li className="flex items-start gap-2"><span>✓</span> Purchase physical items wholesale</li>
                  <li className="flex items-start gap-2"><span>✓</span> Deliver tangible gifts directly</li>
                  <li className="flex items-start gap-2"><span>✓</span> Document every delivery journey</li>
                </ul>
              </div>

              {/* What We Don't Do */}
              <div className="space-y-6">
                <h4 className="flex items-center gap-2 font-black text-red-500 text-lg uppercase tracking-wider">
                  <XCircle className="w-6 h-6" /> What We Don't Do
                </h4>
                <ul className="space-y-4 text-gray-500 font-bold opacity-80">
                  <li className="flex items-start gap-2"><span>✕</span> Transfer money to orphanages</li>
                  <li className="flex items-start gap-2"><span>✕</span> Provide monetary assistance</li>
                  <li className="flex items-start gap-2"><span>✕</span> Distribute cash donations</li>
                </ul>
              </div>
            </div>

            {/* --- SOCIAL MARGIN PIE CHART --- */}
            <div className="bg-gray-50 rounded-[2rem] p-8 border border-gray-200">
              <h3 className="text-2xl font-black mb-8 text-center text-gray-800 uppercase tracking-tighter">Social Margin Breakdown</h3>
              
              <div className="flex flex-col items-center">
                <div className="relative w-56 h-56 mb-10">
                  {/* Simplified Pie Chart Visual */}
                  <div className="absolute inset-0 rounded-full border-[24px] border-[#2d5a27] border-r-[#ff7043] border-b-[#ffca28]"></div>
                  <div className="flex items-center justify-center h-full flex-col">
                    <span className="text-4xl font-black text-gray-900">100%</span>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Impact</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                  <div className="bg-white p-5 rounded-2xl text-center shadow-sm border-t-4 border-[#2d5a27]">
                    <p className="text-3xl font-black text-[#2d5a27]">70%</p>
                    <p className="text-[10px] font-extrabold uppercase text-gray-400 mt-1">Procurement & Quality</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl text-center shadow-sm border-t-4 border-[#ff7043]">
                    <p className="text-3xl font-black text-[#ff7043]">20%</p>
                    <p className="text-[10px] font-extrabold uppercase text-gray-400 mt-1">Delivery & Logistics</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl text-center shadow-sm border-t-4 border-[#ffca28]">
                    <p className="text-3xl font-black text-[#ffca28]">10%</p>
                    <p className="text-[10px] font-extrabold uppercase text-gray-400 mt-1">Platform Operations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* --- RIGHT: JOY RECEIPT & VERIFICATION --- */}
          <div className="space-y-8">
            {/* Header Badge */}
            <div className="bg-white rounded-[2.5rem] shadow-xl p-10 border border-gray-100">
               <div className="flex items-center gap-2 text-[#2d5a27] mb-6">
                <ShieldCheck className="w-8 h-8" />
                <span className="font-black uppercase tracking-[0.2em] text-sm">Partner Verification</span>
              </div>
              
              <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">Social Margin Explained</h2>
              <p className="text-gray-600 font-bold text-lg leading-relaxed mb-8">
                Every fulfilled wish comes with a personalized <span className="text-[#26a69a]">Joy Receipt</span> containing GPS and photo-tagged delivery proof.
              </p>

              <div className="space-y-4">
                <h4 className="font-black text-gray-900 uppercase tracking-widest text-xs">Joy Receipt Details Include:</h4>
                <div className="grid grid-cols-1 gap-3">
                  {["Order number and date", "Wish kit details", "Orphanage name and location", "GPS coordinates", "Delivery timestamp", "Photo proof", "GST invoice number"].map((detail) => (
                    <div key={detail} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl text-sm font-bold text-gray-700">
                      <CheckCircle2 className="w-5 h-5 text-[#26a69a]" /> {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Verification Box */}
            <div className="bg-[#1a237e] rounded-[2.5rem] p-10 text-white shadow-2xl">
              <div className="flex items-start gap-4 mb-6">
                <Phone className="w-8 h-8 text-[#ffca28]" />
                <h4 className="text-xl font-black leading-tight uppercase tracking-wider">Verification Contact<br/><span className="text-sm font-medium text-white/60 lowercase tracking-normal">(For Transparency Only)</span></h4>
              </div>
              
              <div className="space-y-4 font-bold text-lg">
                <div className="border-b border-white/10 pb-2 flex justify-between">
                  <span className="text-white/50 text-sm uppercase">Orphanage</span>
                  <span>MyHome Al-Mustafa</span>
                </div>
                <div className="border-b border-white/10 pb-2 flex justify-between">
                  <span className="text-white/50 text-sm uppercase">Official No.</span>
                  <span>021-111-111-297</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50 text-sm uppercase">Email</span>
                  <span className="text-sm">info@almustafa.pk</span>
                </div>
              </div>
              
              <p className="mt-8 text-[11px] text-white/40 leading-relaxed italic">
                Disclaimer: This contact is provided strictly for donors to verify the authenticity of deliveries performed through the Wish Basket platform.
              </p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}