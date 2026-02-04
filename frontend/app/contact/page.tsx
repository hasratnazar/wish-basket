import React from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-20 pt-20">
      {/* HEADER SECTION */}
      <section className="bg-[#2d5a27] py-16 px-6 text-center text-white">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl font-medium opacity-90">We'd love to hear from you</p>
      </section>

      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* LEFT: FORM */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 font-sans">Send Us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
                <input type="text" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#2d5a27]" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address *</label>
                <input type="email" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#2d5a27]" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Subject</label>
                <input type="text" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#2d5a27]" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message *</label>
                <textarea rows={6} className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#2d5a27]" required></textarea>
              </div>
              <button type="submit" className="w-full bg-[#ff7043] text-white py-4 rounded-md font-bold text-lg hover:bg-[#f45d2d] transition-all">
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT: CONTACT INFO */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#2d5a27] mt-1" />
                  <div><p className="font-bold text-sm text-gray-900">Email</p><p className="text-sm text-gray-600">wishbasket.org@gmail.com</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#2d5a27] mt-1" />
                  <div><p className="font-bold text-sm text-gray-900">Phone</p><p className="text-sm text-gray-600">+92 300 0000000</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#2d5a27] mt-1" />
                  <div><p className="font-bold text-sm text-gray-900">Address</p><p className="text-sm text-gray-600">Karachi, Pakistan</p></div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Business Hours</h3>
              <div className="text-sm space-y-2">
                <div className="flex justify-between"><strong>Mon - Fri:</strong> <span>9:00 AM - 6:00 PM</span></div>
                <div className="flex justify-between"><strong>Sat:</strong> <span>10:00 AM - 4:00 PM</span></div>
                <div className="flex justify-between"><strong>Sun:</strong> <span>Closed</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// 1. Add this import at the top
import { sendEmail } from "@/app/actions/sendEmail";

// 2. Update the form tag
<form 
  action={async (formData) => {
    const res = await sendEmail(formData);
    if (res.success) alert("Message sent successfully!");
  }} 
  className="space-y-6"
>
  <div>
    <label className="block text-sm font-bold text-gray-700 mb-2">Full Name *</label>
    <input name="name" type="text" className="w-full p-3 border border-gray-200 rounded-md outline-none" required />
  </div>
  {/* Add 'name' attributes to all your other inputs like email, subject, and message */}
  
  <button type="submit" className="w-full bg-[#ff7043] text-white py-4 rounded-md font-bold text-lg hover:bg-[#f45d2d]">
    Send Message
  </button>
</form>