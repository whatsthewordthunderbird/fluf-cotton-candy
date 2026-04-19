import type { Metadata } from "next";
import Nav from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fluf Cotton Candy",
  description: "Premium cotton candy for theaters, venues, and retail. Available in Blue Raspberry, Banana, Vanilla, Green Apple, and Grape.",
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", rel: "shortcut icon" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "Fluf Cotton Candy",
    description: "Premium cotton candy for theaters, venues, and retail.",
    url: "https://flufcottoncandy.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <Nav />
        {children}
      </body>
    </html>
  );
}
