"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, Plus, Minus } from "lucide-react";
import {
  MenuItem,
  restaurantService,
  Restaurant,
} from "@/services/restaurant-service";
import { useCartStore } from "@/store/useCartStore";

export const MenuView = () => {
  const { id } = useParams() as { id: string };
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const { items, addItem, decreaseQuantity, increaseQuantity } =
    useCartStore();
  const router = useRouter();

  useEffect(() => {
    if (id) {
      restaurantService
        .getRestaurantById(id)
        .then((res) => setRestaurant(res || null));
      restaurantService.getMenuByRestaurantId(id).then((res) => setMenu(res));
    }
  }, [id]);

  if (!restaurant)
    return (
      <div className="flex flex-col min-h-screen items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  return (
    <div className="flex flex-col min-h-screen bg-background pb-32">
      <div className="relative h-72 w-full rounded-b-[3rem] overflow-hidden shadow-sm">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-on-background"></div>
        <div className="absolute top-0 w-full pt-10 px-4 flex justify-between items-center z-10">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-surface-container-lowest/90 backdrop-blur-md flex items-center justify-center shadow-sm"
            aria-label="Go back"
          >
            <ChevronLeft className="w-6 h-6 text-on-surface" />
          </button>
        </div>
        <div className="absolute bottom-10 left-6 z-10 pr-6">
          <h1 className="text-4xl font-display font-bold text-surface-container-lowest drop-shadow-md leading-none mb-2">
            {restaurant.name}
          </h1>
          <p className="text-surface-container text-sm font-medium drop-shadow-md">
            {restaurant.categories.join(" • ")}
          </p>
        </div>
      </div>

      <div className="px-4 py-8">
        <h3 className="font-display font-bold text-2xl text-on-surface mb-6">
          Popular Items
        </h3>
        <div className="flex flex-col gap-6">
          {menu.map((item) => {
            const cartItem = items.find((i) => i.id === item.id);
            return (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0 shadow-sm relative border border-outline-variant/10">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col flex-1 py-1">
                  <h4 className="font-display font-bold text-[17px] text-on-surface leading-snug">
                    {item.name}
                  </h4>
                  <p className="text-[13px] text-on-surface-variant font-body line-clamp-2 mt-1.5">
                    {item.description}
                  </p>
                  <div className="mt-auto flex justify-between items-center pt-2">
                    <span className="font-bold text-primary">
                      Rp {item.price.toLocaleString("id-ID")}
                    </span>

                    {cartItem && cartItem.quantity > 0 ? (
                      <div className="flex items-center gap-3 bg-surface-container rounded-full px-2 py-1 shadow-sm">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-7 h-7 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm hover:scale-105 active:scale-95 transition-all"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-on-primary shadow-[0_4px_10px_-2px_rgba(253,139,0,0.5)] hover:scale-105 active:scale-95 transition-all"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addItem({ ...item, quantity: 1 })}
                        className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_4px_10px_-2px_rgba(253,139,0,0.5)]"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
