"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Restaurant, restaurantService } from "@/services/restaurant-service";

export const RestaurantListView = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    restaurantService.getRestaurants().then((data) => {
      setRestaurants(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-35">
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
          <Link href="/">
            <h1 className="font-headline font-black text-2xl tracking-tighter text-primary">
              YukMakan
            </h1>
          </Link>
        </div>
      </header>

      <div className="flex items-end justify-between mb-8 px-6 pt-5">
        <div>
          <h3 className="font-headline text-3xl font-bold tracking-tight">
            Nearby Delights
          </h3>
          <span className="text-primary font-bold tracking-widest text-xs uppercase">
            Curating the best flavors around you
          </span>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex gap-2">
          <div className="flex-1 bg-surface-container-low rounded-xl px-4 py-3 flex items-center gap-2 border border-outline-variant/20 focus-within:bg-surface-container-lowest focus-within:border-primary/50 transition-colors">
            <Search className="w-5 h-5 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Find restaurant or food"
              className="bg-transparent border-none outline-none flex-1 font-body text-sm text-on-surface placeholder:text-on-surface-variant"
            />
          </div>
          <button className="w-12 rounded-xl bg-surface-container-low flex items-center justify-center border border-outline-variant/20">
            <SlidersHorizontal className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6 p-4 mt-6">
        {loading
          ? [1, 2, 3].map((i) => (
              <Card
                key={i}
                className="flex flex-col h-64 animate-pulse bg-surface-container-low"
                noPadding
              >
                {""}
              </Card>
            ))
          : restaurants.map((r) => (
              <Link href={`/menu/${r.id}`} key={r.id}>
                <Card
                  className="flex flex-col mb-4 overflow-visible relative"
                  noPadding
                >
                  <div className="h-48 w-full rounded-t-3xl overflow-hidden shadow-sm bg-surface-container-low">
                    <Image
                      src={r.image}
                      alt={r.name}
                      width={600}
                      height={400}
                      priority={true}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-display font-bold text-xl text-on-surface">
                        {r.name}
                      </h3>
                      <div className="bg-secondary text-secondary-container px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                        ★ {r.rating}
                      </div>
                    </div>
                    <p className="text-on-surface-variant text-sm font-body mb-3">
                      {r.categories.join(" • ")}
                    </p>

                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1 text-xs font-bold bg-surface-container px-3 py-1.5 rounded-lg text-on-surface">
                        <Image
                          src="/assets/icon/clock.png"
                          alt="time"
                          width={12}
                          height={12}
                        />
                        {r.deliveryTime}
                      </span>
                      <span className="text-sm text-on-surface-variant font-medium">
                        Free Delivery
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
      </div>
    </div>
  );
};
