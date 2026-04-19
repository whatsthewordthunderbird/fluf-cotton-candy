import Image from "next/image";
import StoreFinder from "@/components/StoreFinder";

export const metadata = {
  title: "Where to Buy — Fluf Cotton Candy",
  description: "Find Fluf Cotton Candy near you. Available at Holiday Oil locations across Utah.",
};

export default function WhereToBuy() {
  return (
    <main className="relative text-white min-h-screen flex flex-col">
      {/* Background image */}
      <Image
        src="/images/where_to_buy_background.png"
        alt="Fluf in store"
        fill
        priority
        className="object-cover object-center blur-[2px] scale-105"
      />
      {/* Light overlay */}
      <div className="absolute inset-0 bg-white/75" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-32 pb-24">
        <p className="text-xs font-bold tracking-[0.3em] uppercase text-black/40 mb-3">Find Fluf</p>
        <h1 className="text-4xl md:text-6xl font-black text-center text-black mb-4">Where to Buy</h1>
        <p className="text-black/50 text-center mb-12 max-w-md">
          Enter your zip code or share your location to find the nearest store carrying Fluf.
        </p>
        <StoreFinder />
      </div>
    </main>
  );
}
