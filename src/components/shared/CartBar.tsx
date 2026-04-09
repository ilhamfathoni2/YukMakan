"use client";

import { usePathname, useRouter } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

/** Pages where the CartBar should NOT appear */
const HIDDEN_PATHS = ["/checkout", "/tracking"];

export const CartBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const getTotal = useCartStore((s) => s.getTotal);

  const totalItems = items.reduce((acc, i) => acc + i.quantity, 0);
  const totalPrice = getTotal();

  const isHidden =
    totalItems === 0 ||
    HIDDEN_PATHS.some((p) => pathname.startsWith(p));

  if (isHidden) return null;

  /** Check if BottomNav is also visible on this page */
  const BOTTOM_NAV_PATHS = ["/", "/saved", "/orders", "/profile"];
  const hasBottomNav = BOTTOM_NAV_PATHS.some((path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path)
  );

  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 w-full max-w-xl z-50 ${
        hasBottomNav ? "bottom-[68px]" : "bottom-0"
      }`}
    >
      <div className="mx-4 mb-3 p-4 bg-[#8C4A00] rounded-2xl shadow-[0_8px_30px_-6px_rgba(140,74,0,0.4)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <ShoppingBag className="w-6 h-6 text-on-primary" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold">
              {totalItems}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-white/70 text-xs font-medium">Total</span>
            <span className="text-white font-bold text-lg leading-tight">
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>
        </div>
        <button
          onClick={() => router.push("/checkout")}
          className="bg-white text-[#8C4A00] font-bold px-6 py-3 rounded-xl hover:bg-white/90 active:scale-95 transition-all"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
