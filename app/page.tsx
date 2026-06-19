import { MessageCircle, Home, Search, CheckCircle2 } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Bahria Estates</span>
          </div>
          <a href="https://wa.me/923255237728" className="hidden sm:inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-medium transition">
            <MessageCircle className="w-4 h-4" />
            WhatsApp Inquiry
          </a>
        </div>
      </nav>
      <section className="relative">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(15,23,42,0.7), rgba(15,23,42,0.85)), url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1600&q=80')" }} />
        <div className="relative max-w-7xl mx-auto px-6 py-28 sm:py-36 text-white">
          <div className="max-w-3xl">
            <div className="inline-block bg-emerald-600/20 border border-emerald-400/30 text-emerald-300 px-3 py-1 rounded-full text-sm mb-6">
              Trusted in Bahria Town and DHA Islamabad since 2018
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-6">
              Find Your Next <span className="text-emerald-400">Home</span> in Bahria Town and DHA.
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl">
              Verified listings. Honest pricing. 24/7 WhatsApp support. We help families and investors close deals safely and fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/923255237728" className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 px-7 py-3.5 rounded-lg font-semibold transition">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a href="#listings" className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-7 py-3.5 rounded-lg font-semibold transition">
                <Search className="w-5 h-5" />
                Browse Listings
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" />500+ Properties Sold</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" />24/7 WhatsApp Support</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" />Verified Listings Only</div>
            </div>
          </div>
        </div>
      </section>
      <section id="listings" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Featured Properties</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-3">Hand-picked Listings This Week</h2>
            <p className="text-slate-600 text-lg max-w-2xl">Verified properties across Bahria Town, DHA, and Gulberg. All inquiries answered within 5 minutes on WhatsApp.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "10 Marla House", area: "Bahria Town Phase 8", price: "PKR 4.5 Cr", beds: 5, baths: 6, img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80", tag: "For Sale" },
              { title: "1 Kanal Villa", area: "DHA Phase 2 Islamabad", price: "PKR 8.2 Cr", beds: 6, baths: 7, img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", tag: "For Sale" },
              { title: "5 Marla Modern Home", area: "Bahria Phase 7", price: "PKR 2.8 Cr", beds: 3, baths: 4, img: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&q=80", tag: "New" },
              { title: "2 Kanal Luxury House", area: "DHA Phase 5 Islamabad", price: "PKR 14 Cr", beds: 7, baths: 8, img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80", tag: "Premium" },
              { title: "8 Marla Townhouse", area: "Bahria Town Phase 8", price: "PKR 3.6 Cr", beds: 4, baths: 5, img: "https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=800&q=80", tag: "For Sale" },
              { title: "1 Kanal Plot + Build", area: "DHA Valley Islamabad", price: "PKR 6.5 Cr", beds: 5, baths: 6, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", tag: "For Sale" },
            ].map((p, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition group">
                <div className="relative h-56 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                  <div className="absolute top-4 left-4 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full">{p.tag}</div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg">{p.title}</h3>
                    <div className="text-emerald-600 font-bold">{p.price}</div>
                  </div>
                  <div className="text-slate-500 text-sm mb-4">{p.area}</div>
                  <div className="flex items-center justify-between text-sm text-slate-600 border-t border-slate-100 pt-4">
                    <span>{p.beds} Beds</span>
                    <span>{p.baths} Baths</span>
                    <a href="https://wa.me/923255237728" className="inline-flex items-center gap-1 text-emerald-600 font-semibold hover:text-emerald-700">
                      <MessageCircle className="w-4 h-4" /> Inquire
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">AI WhatsApp Assistant</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-5 leading-tight">Never Lose a Lead. <span className="text-emerald-600">Even at Midnight.</span></h2>
            <p className="text-slate-600 text-lg mb-6">Most buyers inquire after office hours. By next morning, they have already moved on. Our AI assistant replies instantly in Urdu and English, qualifies the lead, and books a callback — automatically.</p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="font-semibold">Instant replies, 24/7</div>
                  <div className="text-slate-600 text-sm">Buyers get a response in seconds, not hours.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="font-semibold">Urdu and English, naturally</div>
                  <div className="text-slate-600 text-sm">Local buyers feel comfortable. No robotic English.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <div className="font-semibold">Qualified leads only</div>
                  <div className="text-slate-600 text-sm">Time-wasters filtered out before you pick up the phone.</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-100 rounded-3xl p-6 sm:p-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-sm mx-auto">
              <div className="bg-emerald-600 text-white px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Home className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Bahria Estates</div>
                  <div className="text-xs text-emerald-100">online · replies instantly</div>
                </div>
              </div>
              <div className="p-4 space-y-3 bg-[#e5ddd5] min-h-[400px]">
                <div className="flex justify-end">
                  <div className="bg-[#dcf8c6] rounded-lg px-3 py-2 max-w-[80%] text-sm">
                    Aoa, Bahria Phase 8 mein 10 marla available hai?
                    <div className="text-[10px] text-slate-500 text-right mt-1">11:47 PM ✓✓</div>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg px-3 py-2 max-w-[80%] text-sm shadow-sm">
                    Walaikum Assalam! Ji haan, abhi 3 options available hain:
                    <br /><br />
                    🏠 10 Marla Corner — PKR 4.5 Cr
                    <br />
                    🏠 10 Marla Park Facing — PKR 4.8 Cr
                    <br />
                    🏠 10 Marla New Build — PKR 5.2 Cr
                    <div className="text-[10px] text-slate-400 text-right mt-1">11:47 PM</div>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg px-3 py-2 max-w-[80%] text-sm shadow-sm">
                    Aap ka budget aur timing batayein, agent kal subah call kar lega — kis number pe?
                    <div className="text-[10px] text-slate-400 text-right mt-1">11:47 PM</div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-[#dcf8c6] rounded-lg px-3 py-2 max-w-[80%] text-sm">
                    Budget 4.5-5 Cr. Call on 0333-xxxxxxx
                    <div className="text-[10px] text-slate-500 text-right mt-1">11:48 PM ✓✓</div>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white rounded-lg px-3 py-2 max-w-[80%] text-sm shadow-sm">
                    Bohat shukriya! Aapki inquiry record ho gayi. Tariq sahab subah 10 baje call karenge. InshaAllah 🤝
                    <div className="text-[10px] text-slate-400 text-right mt-1">11:48 PM</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-4 text-sm text-slate-500">↑ Live demo of AI auto-reply at 11:47 PM</div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">What We Do</div>
            <h2 className="text-3xl sm:text-4xl font-bold">Buy. Sell. Rent.</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { title: "Buy a Property", desc: "Verified houses, plots, and apartments across Bahria Town, DHA, and Gulberg.", icon: Home },
              { title: "Sell with Confidence", desc: "We market your property professionally and bring qualified buyers only — no time wasters.", icon: Search },
              { title: "Rent Made Easy", desc: "Both residential and commercial rentals, with proper documentation and verified tenants.", icon: MessageCircle },
            ].map((s, i) => (
              <div key={i} className="bg-white p-7 rounded-2xl border border-slate-200 hover:border-emerald-300 transition">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-5">
                  <s.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                <p className="text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-3">Why Choose Us</div>
            <h2 className="text-3xl sm:text-4xl font-bold">Numbers Don't Lie</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: "500+", label: "Properties Sold" },
              { num: "8 Years", label: "In the Market" },
              { num: "1,200+", label: "Happy Clients" },
              { num: "24/7", label: "WhatsApp Support" },
            ].map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                <div className="text-3xl sm:text-4xl font-bold text-emerald-400 mb-2">{s.num}</div>
                <div className="text-slate-300 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-3">Get in Touch</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let's Find Your Property.</h2>
            <p className="text-slate-600 mb-8">Send us a message or reach out on WhatsApp. We typically reply within 5 minutes during the day, and our AI assistant handles after-hours inquiries.</p>
            <div className="space-y-4">
              <a href="https://wa.me/923255237728" className="flex items-center gap-3 text-slate-700 hover:text-emerald-600">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center"><MessageCircle className="w-5 h-5 text-emerald-600" /></div>
                <div>
                  <div className="text-xs text-slate-500">WhatsApp</div>
                  <div className="font-semibold">+92 325 5237728</div>
                </div>
              </a>
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center"><Home className="w-5 h-5 text-emerald-600" /></div>
                <div>
                  <div className="text-xs text-slate-500">Office</div>
                  <div className="font-semibold">Business District, Bahria Town Phase 8, Rawalpindi</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">Your Name</label>
                <input type="text" placeholder="e.g. Ahmed Khan" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">WhatsApp Number</label>
                <input type="text" placeholder="03XX-XXXXXXX" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-slate-700">What are you looking for?</label>
                <textarea rows={4} placeholder="e.g. 10 Marla house in Bahria Phase 8, budget 4-5 Cr" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-emerald-500 focus:outline-none"></textarea>
              </div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition">Send Inquiry</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center"><Home className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-white">Bahria Estates</span>
          </div>
          <div className="text-sm">© 2026 Bahria Estates. Trusted property partner in Pakistan.</div>
        </div>
      </footer>
    </main>
  );
}