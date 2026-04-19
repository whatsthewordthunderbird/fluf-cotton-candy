import Image from "next/image";
import TypewriterHeadline from "@/components/TypewriterHeadline";

const FLAVORS = [
  { name: "Blue Raspberry", color: "#7ec8e3", hoverBg: "#d6f0f9", img: "/images/blue_ras.png" },
  { name: "Banana",         color: "#ffe066", hoverBg: "#fff9d6", img: "/images/banana.png" },
  { name: "Vanilla",        color: "#f5c9a0", hoverBg: "#fdf2e8", img: "/images/pink_vanilla.png" },
  { name: "Green Apple",    color: "#a8e06a", hoverBg: "#eaf9d6", img: "/images/green_apple.png" },
  { name: "Grape",          color: "#c084fc", hoverBg: "#f0d6fd", img: "/images/grape.png" },
];

export default function Home() {
  return (
    <main className="bg-[#0d0d0d] text-white">


      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image
          src="/images/fluf_hero_main.png"
          alt="Woman enjoying Fluf Cotton Candy at a movie theater"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 w-full">
          <div className="md:w-2/3 md:flex md:flex-col md:items-center px-8 md:px-16">
          <div className="flex flex-col items-start">
            <Image
              src="/images/fluf_logo.svg"
              alt="Fluf Cotton Candy"
              width={320}
              height={180}
              className="invert mb-6"
            />
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              The sweetest<br />addition to your<br />concession stand.
            </h1>
          </div>
          <p className="text-lg text-white/70 mb-8 max-w-md">
            Fluf brings impulse-buy magic to theaters, convenience stores, and venues across Utah — and we&apos;re growing.
          </p>
          <a
            href="#contact"
            className="inline-block bg-pink-400 hover:bg-pink-300 text-black font-bold px-8 py-4 rounded-full text-sm tracking-wide transition-colors duration-150"
          >
            Become a Distributor
          </a>
          </div>
        </div>
      </section>

      {/* FLAVORS */}
      <section className="pt-6 pb-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-black/40 mb-3 text-center pt-10">The Lineup</p>
        <TypewriterHeadline />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {FLAVORS.map((f) => (
            <div key={f.name} className="group flex flex-col gap-0">
              {/* Card image area */}
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={f.img}
                  alt={f.name}
                  fill
                  className="object-contain"
                />
                <p className="absolute bottom-0 left-0 right-0 text-sm font-bold text-black text-center pb-2 bg-white">{f.name}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* WHY FLUF */}
      <section className="py-24 px-6 bg-white/[0.03]">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-pink-300 mb-3 text-center">Why Fluf</p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16">Built for high-traffic venues.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Impulse-Buy Ready",
                body: "Pre-packaged in clear branded cups — grab-and-go format that drives sales at the register with zero prep time.",
              },
              {
                title: "Fast Turnaround",
                body: "1-week lead time from receipt of PO. MOQ of just 100 units means you can start small and scale fast.",
              },
              {
                title: "0% Fat, Cholesterol & Sodium",
                body: "A guilt-free indulgence your customers will come back for. Certified clean label.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white/5 rounded-2xl p-8 border border-white/5">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THEATER PITCH */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-pink-300 mb-3">For Theater Chains</p>
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          Cotton candy that belongs<br className="hidden md:block" /> at the movies.
        </h2>
        <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
          Fluf was designed with the theater concession experience in mind. Our clear branded cups are visually
          striking, easy to merchandise, and create a moment customers photograph and share. Currently in
          discussions with theater chains across the region.
        </p>
        <a
          href="#contact"
          className="inline-block border border-white/30 hover:bg-white hover:text-black font-bold px-8 py-4 rounded-full text-sm tracking-wide transition-colors duration-150"
        >
          Let&apos;s Talk
        </a>
      </section>

      {/* ORDERING SPECS */}
      <section className="py-24 px-6 bg-white/[0.03]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-pink-300 mb-3 text-center">Order Info</p>
          <h2 className="text-4xl font-black text-center mb-12">Simple to order. Easy to stock.</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { label: "MOQ", value: "100 units" },
              { label: "Lead Time", value: "1 week" },
              { label: "Shelf Life", value: "2 months" },
              { label: "Terms", value: "Net 30" },
              { label: "Shipping", value: "FOB Lehi, UT" },
              { label: "Storage", value: "Below 85°F" },
            ].map((item) => (
              <div key={item.label} className="bg-white/5 rounded-xl p-6 border border-white/5">
                <p className="text-xs text-white/40 uppercase tracking-widest mb-1">{item.label}</p>
                <p className="text-xl font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 max-w-2xl mx-auto text-center">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-pink-300 mb-3">Get In Touch</p>
        <h2 className="text-4xl md:text-5xl font-black mb-6">Ready to carry Fluf?</h2>
        <p className="text-white/60 mb-10">
          Reach out to Eric directly — whether you&apos;re a theater chain, distributor, or retailer looking to add something sweet.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="mailto:eric@flufcottoncandy.com"
            className="bg-pink-400 hover:bg-pink-300 text-black font-bold px-8 py-4 rounded-full text-sm tracking-wide transition-colors duration-150 w-full sm:w-auto"
          >
            eric@flufcottoncandy.com
          </a>
          <a
            href="tel:8013198214"
            className="border border-white/30 hover:bg-white hover:text-black font-bold px-8 py-4 rounded-full text-sm tracking-wide transition-colors duration-150 w-full sm:w-auto"
          >
            (801) 319-8214
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <Image
            src="/images/fluf_logo.svg"
            alt="Fluf Cotton Candy"
            width={60}
            height={34}
            className="invert opacity-50"
          />
          <p className="text-white/30 text-sm text-center">
            © {new Date().getFullYear()} Fluf Cotton Candy · Lehi, UT · flufcottoncandy.com
          </p>
        </div>
      </footer>

    </main>
  );
}
