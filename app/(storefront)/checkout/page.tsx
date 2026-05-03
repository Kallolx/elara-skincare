"use client";

import React, { useState } from "react";
import SiteContainer from "@/components/SiteContainer";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import {
  IoChevronBackOutline,
  IoCheckmarkCircle,
  IoChevronDownOutline,
} from "react-icons/io5";

export default function CheckoutPage() {
  const { cart, totalAmount } = useCart();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const hasShippingCharge = cart.some((item) => item.freeDelivery === false);
  const shippingCost = hasShippingCharge ? 15 : 0;
  const finalTotal = totalAmount + shippingCost;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrderPlaced(true);
    // In a real app, clear cart here
  };

  if (isOrderPlaced) {
    return (
      <div className="min-h-screen bg-[var(--brand-background)] flex items-start pt-16 justify-center">
        <SiteContainer>
          <div className="max-w-xl mx-auto text-center py-20 bg-white rounded-[3rem] shadow-2xl shadow-black/5 p-12 border border-black/5">
            <div className="w-20 h-20 bg-[#C1FF00] rounded-full flex items-center justify-center mx-auto mb-8 text-[var(--brand-primary)]">
              <IoCheckmarkCircle size={48} />
            </div>
            <h1
              className="text-4xl font-extrabold text-[var(--brand-primary)] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Order Placed!
            </h1>
            <p className="text-[var(--brand-secondary)] opacity-60 mb-10 leading-relaxed">
              Thank you for choosing Elara. Your order has been successfully
              placed and is being processed. You will receive a confirmation
              email shortly.
            </p>
            <Link
              href="/shop"
              className="inline-block px-12 py-5 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
            >
              Continue Shopping
            </Link>
          </div>
        </SiteContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--brand-background)]">
      <SiteContainer>
        <div className="flex flex-col lg:flex-row gap-16 mt-4">
          {/* Left Column: Details & Payment */}
          <div className="flex-1">
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-8"
            >
              {/* Shipping Details - Minimalist (No Labels) */}
              <section>
                <div className="flex items-center gap-4 mb-8">
                  <Link
                    href="/"
                    className="w-10 h-10 rounded-full border border-black/5 flex items-center justify-center hover:bg-black hover:text-white transition-colors text-[var(--brand-primary)]"
                  >
                    <IoChevronBackOutline size={18} />
                  </Link>
                  <h2
                    className="text-3xl font-extrabold text-[var(--brand-primary)]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Shipping Details
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                  />
                  <div className="relative">
                    <select className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm appearance-none cursor-pointer">
                      <option value="">Select City</option>
                      <option value="dhaka">Dhaka</option>
                      <option value="chattogram">Chattogram</option>
                      <option value="sylhet">Sylhet</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <IoChevronDownOutline size={14} />
                    </div>
                  </div>
                  <div className="relative">
                    <select className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm appearance-none cursor-pointer">
                      <option value="">Select Area</option>
                      <option value="gulshan">Gulshan</option>
                      <option value="banani">Banani</option>
                      <option value="dhanmondi">Dhanmondi</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <IoChevronDownOutline size={14} />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <input
                      required
                      type="text"
                      placeholder="Full Delivery Address"
                      className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <textarea
                      placeholder="Order Note (Optional)"
                      rows={3}
                      className="w-full bg-white border border-black/20 rounded-xl px-6 py-4 outline-none focus:border-[var(--brand-primary)] transition-colors text-sm resize-none"
                    ></textarea>
                  </div>
                </div>
              </section>

              {/* Ultra-Compact Payment Method List */}
              <section>
                <h2
                  className="text-3xl font-extrabold text-[var(--brand-primary)] mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: "cod", label: "Cash on Delivery" },
                    { id: "bkash", label: "bKash" },
                    { id: "nagad", label: "Nagad" },
                    { id: "card", label: "Card / Pay" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-lg border transition-all ${
                        paymentMethod === method.id
                          ? "border-[var(--brand-primary)] bg-white shadow-sm"
                          : "border-black/5 bg-white hover:border-black/10"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                            paymentMethod === method.id
                              ? "border-[var(--brand-primary)] bg-[var(--brand-primary)]"
                              : "border-black/20 bg-transparent"
                          }`}
                        >
                          {paymentMethod === method.id && (
                            <div className="w-1 h-1 rounded-full bg-white" />
                          )}
                        </div>
                        <div className="w-7 h-7 rounded-full bg-black/5 border border-black/5 flex-shrink-0" />{" "}
                        {/* Placeholder circle icon */}
                        <span className="text-[11px] font-bold text-[var(--brand-primary)] uppercase tracking-widest leading-none">
                          {method.label}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </form>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-[400px]">
            <div className="bg-white rounded-[3rem] p-8 border border-black/20 sticky top-28 shadow-xl shadow-black/[0.02]">
              <h3
                className="text-2xl font-extrabold text-[var(--brand-primary)] mb-8"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Order Summary
              </h3>

              <div className="max-h-[300px] overflow-y-auto pr-2 space-y-6 mb-4 scrollbar-hide">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-16 bg-black/[0.02] rounded-md overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[var(--brand-primary)] truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">
                        CODE: {item.id}
                      </p>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs font-bold text-[var(--brand-primary)] opacity-60">
                          Qty: {item.quantity}
                        </span>
                        <span className="text-sm font-black text-[var(--brand-primary)]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Voucher Code */}
              <div className="mb-4 pt-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="flex-1 bg-black/[0.03] border border-black/5 rounded-xl px-4 py-3 text-xs outline-none focus:bg-white transition-all"
                  />
                  <button className="px-6 bg-[var(--brand-primary)] text-white rounded-xl text-[10px] font-bold uppercase tracking-widest">
                    Apply
                  </button>
                </div>
              </div>

              {/* Totals */}
              <div className="space-y-4 pt-4 border-t border-black/5">
                <div className="flex justify-between text-sm">
                  <span className="opacity-40">Subtotal</span>
                  <span className="font-bold text-[var(--brand-primary)]">
                    ${totalAmount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="opacity-40">Shipping</span>
                  <span
                    className={`font-bold ${shippingCost === 0 ? "text-yellow-500" : "text-[var(--brand-primary)]"}`}
                  >
                    {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-xl font-black text-[var(--brand-primary)] pt-4 border-t border-black/5">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                className="w-full mt-8 py-5 bg-[var(--brand-primary)] text-[var(--brand-background)] rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:scale-[0.98] transition-transform shadow-2xl shadow-black/20"
              >
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>
      </SiteContainer>
    </div>
  );
}
