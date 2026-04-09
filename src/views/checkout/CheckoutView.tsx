"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  MapPin,
  CreditCard,
  Receipt,
  Plus,
  Minus,
  X,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useCartStore } from "@/store/useCartStore";

export const CheckoutView = () => {
  const { items, getTotal, clearCart, increaseQuantity, decreaseQuantity } =
    useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<"gopay" | "card">(
    "gopay"
  );
  const [driverNote, setDriverNote] = useState("");
  const [restaurantNote, setRestaurantNote] = useState("");
  const router = useRouter();

  const handleCheckout = () => {
    clearCart();
    router.push("/tracking");
  };

  const handleCancel = () => {
    clearCart();
    router.back();
  };

  const deliveryFee = 12000;
  const serviceFee = 3000;
  const total = getTotal();
  const grandTotal =
    items.length === 0 ? 0 : total + deliveryFee + serviceFee;

  return (
    <div className="flex flex-col min-h-screen bg-background pb-40">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/90 backdrop-blur-md pt-10 pb-4 px-4 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center shrink-0"
        >
          <ChevronLeft className="w-6 h-6 text-on-surface" />
        </button>
        <h1 className="text-xl font-display font-bold flex-1">Checkout</h1>
      </header>

      <div className="p-4 flex flex-col gap-6">
        {/* ── Delivery Address ── */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-lg text-on-surface">
              Delivery Address
            </h3>
            <button className="text-primary text-sm font-bold hover:underline">
              Change
            </button>
          </div>
          <Card
            className="flex items-center gap-4 p-4 border border-outline-variant/10 shadow-sm"
            noPadding
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 ml-4">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="flex-1 py-4">
              <h4 className="font-bold text-on-surface text-[15px]">Home</h4>
              <p className="text-sm text-on-surface-variant line-clamp-2 mt-0.5 leading-relaxed">
                Jl. Sudirman No. 45, Jakarta Selatan
              </p>
            </div>
          </Card>
        </section>

        {/* ── Note to Driver (inline) ── */}
        <div className="bg-surface-container-lowest rounded-2xl px-4 py-3 border border-outline-variant/10">
          <input
            type="text"
            value={driverNote}
            onChange={(e) => setDriverNote(e.target.value)}
            placeholder="Add a note for the driver (e.g., gate code, landmark)"
            className="w-full bg-transparent text-on-surface text-sm font-body outline-none placeholder:text-on-surface-variant/40"
            maxLength={200}
          />
        </div>

        {/* ── Order Summary ── */}
        <section>
          <h3 className="font-display font-bold text-lg mb-3 text-on-surface">
            Order Summary
          </h3>
          <div className="flex flex-col gap-5">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm border border-outline-variant/10 flex flex-col items-center text-on-surface-variant">
                <Receipt className="w-12 h-12 mb-2 opacity-20" />
                <p className="text-sm font-medium">Your cart is empty.</p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 items-start"
                >
                  {/* Item Image */}
                  <div className="w-[72px] h-[72px] rounded-2xl overflow-hidden shrink-0 relative border border-outline-variant/10 shadow-sm">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Item Details + Controls */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-display font-bold text-[15px] text-on-surface leading-snug line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="font-bold text-on-surface text-[15px] shrink-0">
                        Rp{" "}
                        {(item.price * item.quantity).toLocaleString("id-ID")}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Rp {item.price.toLocaleString("id-ID")} / item
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 mt-2.5">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center hover:scale-105 active:scale-95 transition-all border border-outline-variant/10"
                        aria-label={`Decrease ${item.name}`}
                      >
                        {item.quantity === 1 ? (
                          <X className="w-4 h-4 text-red-500" />
                        ) : (
                          <Minus className="w-4 h-4 text-on-surface-variant" />
                        )}
                      </button>
                      <span className="font-bold text-base w-5 text-center text-on-surface">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:scale-105 active:scale-95 transition-all shadow-sm"
                        aria-label={`Increase ${item.name}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* ── Note to Restaurant (inline) ── */}
        {items.length > 0 && (
          <div className="bg-surface-container-lowest rounded-2xl px-4 py-3 border border-outline-variant/10">
            <input
              type="text"
              value={restaurantNote}
              onChange={(e) => setRestaurantNote(e.target.value)}
              placeholder="Add a note for the restaurant (e.g., allergies, no chili)"
              className="w-full bg-transparent text-on-surface text-sm font-body outline-none placeholder:text-on-surface-variant/40"
              maxLength={200}
            />
          </div>
        )}

        {/* ── Payment Method (radio style) ── */}
        <section>
          <h3 className="font-display font-bold text-lg mb-3 text-on-surface">
            Payment Method
          </h3>
          <div className="bg-surface-container-lowest rounded-3xl shadow-sm border border-outline-variant/10 overflow-hidden">
            {/* GoPay */}
            <button
              onClick={() => setPaymentMethod("gopay")}
              className={`w-full flex items-center gap-4 px-5 py-4 transition-colors ${paymentMethod === "gopay" ? "bg-primary/5" : ""}`}
            >
              <div className="w-10 h-10 rounded-full bg-[#00AEDE]/10 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5 text-[#00AEDE]" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-bold text-on-surface text-[15px]">
                  GoPay
                </h4>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Balance: Rp 450.000
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === "gopay" ? "border-primary" : "border-outline-variant/30"}`}
              >
                {paymentMethod === "gopay" && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                )}
              </div>
            </button>

            <div className="h-px bg-outline-variant/10 mx-5" />

            {/* Card */}
            <button
              onClick={() => setPaymentMethod("card")}
              className={`w-full flex items-center gap-4 px-5 py-4 transition-colors ${paymentMethod === "card" ? "bg-primary/5" : ""}`}
            >
              <div className="w-10 h-10 rounded-full bg-on-surface/5 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-on-surface-variant" />
              </div>
              <div className="flex-1 text-left">
                <h4 className="font-bold text-on-surface text-[15px]">
                  Debit/Credit Card
                </h4>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  Visa, Mastercard, JCB
                </p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${paymentMethod === "card" ? "border-primary" : "border-outline-variant/30"}`}
              >
                {paymentMethod === "card" && (
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                )}
              </div>
            </button>
          </div>
        </section>

        {/* ── Price Breakdown ── */}
        {items.length > 0 && (
          <section className="bg-surface-container-lowest rounded-3xl p-5 shadow-sm border border-outline-variant/10">
            <div className="flex justify-between text-[15px] text-on-surface-variant font-medium mb-3">
              <span>Subtotal</span>
              <span className="text-on-surface">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex justify-between text-[15px] text-on-surface-variant font-medium mb-3">
              <span>Delivery Fee</span>
              <span className="text-on-surface">
                Rp {deliveryFee.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex justify-between text-[15px] text-on-surface-variant font-medium mb-5">
              <span>Service Fee</span>
              <span className="text-on-surface">
                Rp {serviceFee.toLocaleString("id-ID")}
              </span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-4 border-t border-outline-variant/10">
              <span className="text-on-surface">Total</span>
              <span className="text-primary">
                Rp {grandTotal.toLocaleString("id-ID")}
              </span>
            </div>
          </section>
        )}
      </div>

      {/* ── Fixed Bottom: Cancel + Place Order ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl z-50">
        <div className="p-4 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_-10px_40px_rgba(140,74,0,0.08)] border-t border-outline-variant/10 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] flex flex-col gap-3">
          <Button
            size="lg"
            className="w-full h-14 text-lg font-semibold bg-[#8C4A00] hover:bg-[#6F3A00] rounded-2xl shadow-md transition-colors"
            disabled={items.length === 0}
            onClick={handleCheckout}
          >
            Place Order • Rp {grandTotal.toLocaleString("id-ID")}
          </Button>
          <button
            onClick={handleCancel}
            className="w-full h-12 rounded-2xl border border-outline-variant/20 text-on-surface-variant font-bold text-base hover:bg-surface-container active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            Cancel Order
          </button>
        </div>
      </div>
    </div>
  );
};
