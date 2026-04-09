"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, House, ScrollText, User } from 'lucide-react';

interface NavItem {
  href: string;
  label: string;
  icon: any;       // inactive icon path
  activeIcon?: string; // optional distinct active state (same file if same)
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home", icon: <House /> },
  { href: "/saved", label: "Saved", icon: <Bookmark /> },
  { href: "/orders", label: "Orders", icon: <ScrollText /> },
  { href: "/profile", label: "Profile", icon: <User /> },
];

const VISIBLE_PATHS = ["/", "/saved", "/orders", "/profile"];

export function BottomNav() {
  const pathname = usePathname();

  const isVisible = VISIBLE_PATHS.some((path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path)
  );

  if (!isVisible) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full max-w-xl mx-auto z-50 bg-white">
      <div className="flex justify-around items-center w-full max-w-md mx-auto py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))]">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center rounded-full px-5 py-2 transition-all duration-200 active:scale-95 relative
                ${isActive
                  ? "text-primary bg-surface-container-low"
                  : "text-on-surface/70 hover:text-primary"
                }`}
            >
              <div className="relative">
                {item.icon}
              </div>
              <span className="font-label text-sm font-semibold mt-0.5">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
