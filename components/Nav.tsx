"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/where-to-buy", label: "Where to Buy" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-black/40 backdrop-blur-md">
      <Link href="/">
        <Image
          src="/images/fluf_logo.svg"
          alt="Fluf Cotton Candy"
          width={80}
          height={45}
          className="invert"
        />
      </Link>
      <div className="flex items-center gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-semibold tracking-wide transition-colors duration-150 ${
              pathname === link.href ? "text-white" : "text-white/60 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <a
          href="mailto:eric@flufcottoncandy.com"
          className="text-sm font-semibold tracking-wide border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors duration-150"
        >
          Partner With Us
        </a>
      </div>
    </nav>
  );
}
