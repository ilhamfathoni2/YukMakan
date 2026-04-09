"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Search, SlidersHorizontal } from "lucide-react";

// ── Category data ──────────────────────────────────────────────
const CATEGORIES = [
  { name: "Burger", icon: "/assets/icon/burger.svg" },
  { name: "Pizza", icon: "/assets/icon/pizza.svg" },
  { name: "Bento", icon: "/assets/icon/bento.svg" },
  { name: "Pastry", icon: "/assets/icon/pastry.svg" },
  { name: "Ramen", icon: "/assets/icon/ramen.svg" },
  { name: "Dessert", icon: "/assets/icon/dessert.svg" },
  { name: "Coffee", icon: "/assets/icon/coffe.svg" },
  { name: "Seafood", icon: "/assets/icon/seafod.svg" },
];

// ── Restaurant cards data ──────────────────────────────────────
const RESTAURANTS = [
  {
    id: "1",
    name: "Pizzeria Napoli Premium",
    cuisine: "Italian • Authentic Woodfired • $$",
    rating: "4.8 (2k+)",
    time: "20-30 min",
    badge: {
      label: "Free Delivery",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    image: "/assets/image/pizzeria_napoli_premium.png",
  },
  {
    id: "2",
    name: "The Sushi Curator",
    cuisine: "Japanese • Fine Dining • $$$",
    rating: "4.9 (1.5k+)",
    time: "35-45 min",
    badge: {
      label: "Buy 1 Get 1 Free",
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    image: "/assets/image/the_sushi_curator.png",
  },
  {
    id: "3",
    name: "Garden Fresh Bowls",
    cuisine: "Healthy • Vegan • $$",
    rating: "4.7 (800+)",
    time: "15-25 min",
    badge: {
      label: "Free Delivery",
      color: "text-green-600",
      bg: "bg-green-100",
    },
    image: "/assets/image/garden_fresh_bowls.png",
  },
];

// ══════════════════════════════════════════════════════════════
export const HomeView = () => {
  return (
    <div className="flex flex-col pb-32">
      {/* ── Sticky header ──────────────────────────────────── */}
      <header className="sticky top-0 z-50 bg-[#fff5ed]/90 backdrop-blur-xl">
        <div className="flex justify-between items-center w-full px-6 py-4">
          {/* Location */}
          <div className="flex items-center gap-1.5">
            <MapPin width={20} height={20} className="text-primary" />
            <span className="font-label font-bold text-sm text-on-background/80">
              Jakarta, Central District
            </span>
          </div>
          {/* Brand */}
          <h1 className="font-headline font-black text-2xl tracking-tighter text-primary">
            YukMakan
          </h1>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative px-6 pt-4 pb-12 overflow-hidden">
        <div className="hero-gradient rounded-2xl px-8 py-26 relative overflow-hidden flex flex-col">
          {/* Text */}
          <div className="relative z-10">
            <h2 className="font-headline text-5xl font-extrabold text-white leading-[0.9] tracking-tighter mb-4">
              Hungry?
            </h2>
            <p className="text-white/80 text-base font-medium max-w-xs mb-8">
              The finest flavors from Jakarta&apos;s top kitchens, curated for
              you.
            </p>
            <button className="bg-secondary-container text-on-secondary-container font-bold px-8 py-4 rounded-full active:scale-95 transition-all shadow-xl shadow-black/20">
              Explore Now
            </button>
          </div>

          {/* Circular hero image */}
          <div className="absolute -right-6 -bottom-8 w-64 h-64 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary-container/20 blur-3xl rounded-full" />
            <div className="relative w-56 h-56 rounded-full overflow-hidden border-[12px] border-white/10 shadow-2xl rotate-3">
              <Image
                src="/assets/image/Gourmet Food.png"
                alt="Gourmet Food"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Floating search bar */}
        <div className="max-w-xl mx-auto -mt-6 relative z-20">
          <div className="bg-surface-container-lowest shadow-2xl shadow-primary/10 rounded-full flex items-center p-2 border border-outline-variant/10">
            <div className="p-3">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <input
              type="text"
              placeholder="Search for 'Spicy Ramen' or 'Bento'..."
              className="bg-transparent border-none focus:outline-none w-full font-medium text-sm text-on-background placeholder:text-on-background/30"
            />
            <button className="bg-[#8C4A00] p-3 rounded-full flex items-center justify-center shrink-0 shadow-md hover:bg-[#6F3A00] transition-colors size-12">
              <SlidersHorizontal className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Categories ─────────────────────────────────────── */}
      <section className="px-6 mb-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase">
              Curated
            </span>
            <h3 className="font-headline text-3xl font-bold tracking-tight">
              Categories
            </h3>
          </div>
          <button className="text-primary font-bold text-sm">See All</button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center transition-all group-hover:bg-secondary-container/30 group-hover:-translate-y-1">
                <Image
                  src={cat.icon}
                  alt={cat.name}
                  width={36}
                  height={36}
                  className="object-contain"
                  sizes="(max-width: 36px) 36px"
                />
              </div>
              <span className="font-label text-sm font-semibold text-on-background/70">
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Popular Near You ────────────────────────────────── */}
      <section className="px-6">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-primary font-bold tracking-widest text-xs uppercase">
              Local Favorites
            </span>
            <h3 className="font-headline text-3xl font-bold tracking-tight">
              Popular Near You
            </h3>
          </div>
          <div>
            <Link href="/restaurant">
              <p className="text-primary font-bold text-sm">See All</p>
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          {RESTAURANTS.map((r) => (
            <Link href={`/menu/${r.id}`} key={r.id}>
              <div className="bg-surface-container-lowest rounded-[1rem] overflow-hidden transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98] group">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={r.image}
                    alt={r.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Rating badge */}
                  <div className="absolute top-4 left-4 bg-secondary-container text-on-secondary-container text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Image
                      src="/assets/icon/love.png"
                      alt="star"
                      width={14}
                      height={14}
                    />
                    {r.rating}
                  </div>
                  {/* Time badge */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Image
                      src="/assets/icon/clock.png"
                      alt="time"
                      width={12}
                      height={12}
                    />
                    {r.time}
                  </div>
                </div>
                {/* Info */}
                <div className="p-6">
                  <h4 className="font-headline text-xl font-bold mb-1">
                    {r.name}
                  </h4>
                  <p className="text-on-surface-variant text-sm mb-4">
                    {r.cuisine}
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full ${r.badge.bg} flex items-center justify-center`}
                    >
                      <Image
                        src={
                          r.badge.label === "Free Delivery"
                            ? "/assets/icon/free_delivery.png"
                            : "/assets/icon/discount.png"
                        }
                        alt={r.badge.label}
                        width={14}
                        height={14}
                      />
                    </div>
                    <span className={`text-xs font-semibold ${r.badge.color}`}>
                      {r.badge.label}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
