import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/shared/BottomNav";
import { CartBar } from "@/components/shared/CartBar";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "YukMakan – The Culinary Curator",
  description: "The finest flavors from Jakarta's top kitchens, curated for you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} ${beVietnamPro.variable} antialiased bg-background text-on-background`}
      >
        <div className="mx-auto max-w-xl min-h-dvh bg-background relative shadow-2xl overflow-x-hidden">
          {children}
          <CartBar />
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
