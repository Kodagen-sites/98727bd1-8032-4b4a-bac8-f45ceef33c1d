export default function Page() {
  return (
    <main className="min-h-screen bg-[var(--cream)] text-[var(--ink)]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[var(--cream)]/90 backdrop-blur border-b border-black/5">
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-black tracking-tight text-xl">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand)] text-white text-lg">B</span>
            <span>Burger Bolt</span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
            <a href="#menu" className="hover:text-[var(--brand)]">Menu</a>
            <a href="#deals" className="hover:text-[var(--brand)]">Deals</a>
            <a href="#locations" className="hover:text-[var(--brand)]">Locations</a>
            <a href="#contact" className="hover:text-[var(--brand)]">Contact</a>
          </nav>
          <a href="#order" className="inline-flex items-center rounded-full bg-[var(--brand)] hover:bg-[var(--brand-dark)] text-white font-bold px-5 py-2.5 text-sm shadow-lg shadow-red-500/20">
            Order Now
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--mustard)]/30 text-[var(--brand-dark)] font-bold text-xs px-3 py-1 uppercase tracking-wider">
              Hot &amp; Fresh · 90s Promise
            </span>
            <h1 className="mt-5 text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
              Smashed.<br />
              <span className="text-[var(--brand)]">Stacked.</span><br />
              Devoured.
            </h1>
            <p className="mt-6 text-lg text-black/70 max-w-md">
              Hand-smashed patties, brioche buns, and golden fries — served fast, never frozen. Made the second you order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#order" className="inline-flex items-center rounded-full bg-[var(--brand)] hover:bg-[var(--brand-dark)] text-white font-bold px-7 py-3.5 shadow-xl shadow-red-500/30">
                Order for Pickup
              </a>
              <a href="#menu" className="inline-flex items-center rounded-full bg-white border-2 border-black/10 hover:border-black/30 font-bold px-7 py-3.5">
                See the Menu
              </a>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-black/60">
              <div><span className="text-2xl font-black text-[var(--ink)]">4.9★</span><div>12k reviews</div></div>
              <div><span className="text-2xl font-black text-[var(--ink)]">90s</span><div>average wait</div></div>
              <div><span className="text-2xl font-black text-[var(--ink)]">24</span><div>locations</div></div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-full bg-gradient-to-br from-[var(--mustard)] to-[var(--brand)] blur-3xl opacity-40 absolute inset-0" />
            <div className="relative aspect-square rounded-[3rem] bg-gradient-to-br from-[var(--mustard)] via-[#ff7a3a] to-[var(--brand)] flex items-center justify-center text-[16rem] leading-none shadow-2xl">
              🍔
            </div>
            <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white shadow-xl px-5 py-3 rotate-[-6deg]">
              <div className="text-xs font-bold uppercase text-black/50">Today's Combo</div>
              <div className="font-black text-xl">Double + Fries $8.99</div>
            </div>
            <div className="absolute -top-2 -right-2 rounded-full bg-[var(--brand)] text-white font-black text-sm px-4 py-2 rotate-[8deg] shadow-lg">
              NEW · Chili Cheese
            </div>
          </div>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="bg-white border-y border-black/5">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="text-sm font-bold uppercase tracking-widest text-[var(--brand)]">The Lineup</div>
              <h2 className="text-4xl md:text-5xl font-black mt-2">Crowd favorites</h2>
            </div>
            <a href="#" className="hidden md:inline text-sm font-bold underline underline-offset-4">Full menu →</a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: "🍔", name: "Classic Smash", price: "$6.49", note: "Double patty · cheddar · special sauce" },
              { emoji: "🍟", name: "Golden Fries", price: "$3.29", note: "Hand-cut · sea salt · crispy outside" },
              { emoji: "🌭", name: "Chili Cheese Dog", price: "$5.99", note: "All-beef · house chili · jalapeño" },
              { emoji: "🥤", name: "Thick Shake", price: "$4.49", note: "Vanilla · chocolate · strawberry" },
            ].map((item) => (
              <div key={item.name} className="group rounded-3xl bg-[var(--cream)] p-6 hover:-translate-y-1 transition shadow-sm hover:shadow-xl">
                <div className="text-6xl mb-4 transition-transform group-hover:scale-110">{item.emoji}</div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-black text-lg">{item.name}</h3>
                  <span className="font-black text-[var(--brand)]">{item.price}</span>
                </div>
                <p className="text-sm text-black/60 mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deals */}
      <section id="deals" className="bg-[var(--ink)] text-[var(--cream)]">
        <div className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl bg-[var(--brand)] p-10 relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 text-[20rem] opacity-20 leading-none">🍔</div>
            <div className="relative">
              <div className="text-xs font-bold uppercase tracking-widest text-[var(--mustard)]">App-only deal</div>
              <h3 className="text-4xl md:text-5xl font-black mt-2 max-w-md">2 Smash Combos for $14.99</h3>
              <p className="mt-3 text-white/80 max-w-sm">Every Tuesday. Both come with fries and a drink. Order on the app.</p>
              <a href="#" className="mt-6 inline-flex rounded-full bg-white text-[var(--brand)] font-bold px-6 py-3">Get the app</a>
            </div>
          </div>
          <div className="rounded-3xl bg-[var(--mustard)] text-[var(--ink)] p-10 flex flex-col">
            <div className="text-xs font-bold uppercase tracking-widest">Late Night</div>
            <h3 className="text-3xl font-black mt-2">$1 Fries</h3>
            <p className="mt-2 text-black/70">After 10pm, every day. No catch.</p>
            <div className="mt-auto text-6xl">🍟</div>
          </div>
        </div>
      </section>

      {/* Locations / CTA */}
      <section id="locations" className="mx-auto max-w-6xl px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="text-sm font-bold uppercase tracking-widest text-[var(--brand)]">Find us</div>
          <h2 className="text-4xl md:text-5xl font-black mt-2">24 locations, one obsession.</h2>
          <p className="mt-4 text-black/70 max-w-md">Open 11am to midnight, every day. Drive-thru, dine-in, and delivery in under 30 minutes.</p>
          <div className="mt-6 space-y-3">
            {["Downtown — 412 Main St", "Eastside — 88 Oak Ave", "Airport Plaza — Gate B Food Court"].map((loc) => (
              <div key={loc} className="flex items-center gap-3 text-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand)] text-white text-xs">📍</span>
                {loc}
              </div>
            ))}
          </div>
        </div>
        <div id="order" className="rounded-3xl bg-gradient-to-br from-[var(--brand)] to-[var(--brand-dark)] text-white p-10">
          <h3 className="text-3xl font-black">Hungry now?</h3>
          <p className="mt-2 text-white/80">Order ahead and skip the line.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="inline-flex rounded-full bg-white text-[var(--brand)] font-bold px-6 py-3">Pickup</a>
            <a href="#" className="inline-flex rounded-full bg-[var(--mustard)] text-[var(--ink)] font-bold px-6 py-3">Delivery</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[var(--ink)] text-[var(--cream)]/80">
        <div className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 font-black text-white text-lg">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand)]">B</span>
              Burger Bolt
            </div>
            <p className="mt-3 text-white/60">Fast food, made the right way.</p>
          </div>
          <div>
            <div className="font-bold text-white mb-3">Menu</div>
            <ul className="space-y-2"><li>Burgers</li><li>Sides</li><li>Shakes</li><li>Kids</li></ul>
          </div>
          <div>
            <div className="font-bold text-white mb-3">Company</div>
            <ul className="space-y-2"><li>About</li><li>Careers</li><li>Press</li><li>Franchise</li></ul>
          </div>
          <div>
            <div className="font-bold text-white mb-3">Get in touch</div>
            <ul className="space-y-2"><li>hello@burgerbolt.co</li><li>1-800-BURGERS</li></ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
          © 2026 Burger Bolt. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
