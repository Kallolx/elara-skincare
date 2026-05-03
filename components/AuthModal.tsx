"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  IoCloseOutline,
  IoLogoApple,
  IoMailOutline,
  IoLockClosedOutline,
  IoPersonOutline,
  IoEyeOutline,
  IoEyeOffOutline,
} from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { useCart } from "@/context/CartContext";

export default function AuthModal() {
  const { isAuthOpen, setIsAuthOpen } = useCart();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);

  if (!isAuthOpen) return null;

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
        onClick={() => setIsAuthOpen(false)}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-white rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[500px] animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthOpen(false)}
          className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-[var(--brand-primary)] hover:bg-black hover:text-white transition-all"
        >
          <IoCloseOutline size={20} />
        </button>

        {/* Left Side: Image */}
        <div className="relative w-full md:w-[40%] h-32 md:h-auto overflow-hidden bg-[var(--brand-primary)]">
          <Image
            src="/categories/serums.png"
            alt="Elara Skincare"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-primary)]/60 to-transparent flex flex-col justify-end p-8 text-white">
            <h2
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Elara Ritual
            </h2>
            <p className="text-[10px] opacity-70 leading-relaxed max-w-[180px] uppercase tracking-widest font-bold">
              Personalized skincare journey begins here.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="flex-1 p-6 md:p-10 lg:p-12 flex flex-col justify-center">
          <div className="mb-6 text-center md:text-left">
            <h1
              className="text-2xl md:text-4xl font-extrabold text-[var(--brand-primary)] mb-1"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {mode === "signin" ? "Welcome Back" : "Join Elara"}
            </h1>
            <p className="text-[var(--brand-secondary)] opacity-40 text-md font-medium">
              {mode === "signin"
                ? "Enter your details to continue."
                : "Create your profile for a bespoke experience."}
            </p>
          </div>

          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            {mode === "signup" && (
              <div className="relative group">
                <IoPersonOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--brand-primary)] opacity-30 group-focus-within:opacity-100 transition-opacity" />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-black/[0.03] border border-black/5 rounded-xl py-3.5 pl-12 pr-4 text-xs outline-none focus:bg-white focus:ring-1 ring-black/10 transition-all"
                />
              </div>
            )}

            <div className="relative group">
              <IoMailOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--brand-primary)] opacity-30 group-focus-within:opacity-100 transition-opacity" />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-black/[0.03] border border-black/5 rounded-xl py-3.5 pl-12 pr-4 text-xs outline-none focus:bg-white focus:ring-1 ring-black/10 transition-all"
              />
            </div>

            <div className="relative group">
              <IoLockClosedOutline className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-[var(--brand-primary)] opacity-30 group-focus-within:opacity-100 transition-opacity" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full bg-black/[0.03] border border-black/5 rounded-xl py-3.5 pl-12 pr-12 text-xs outline-none focus:bg-white focus:ring-1 ring-black/10 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--brand-primary)] opacity-30 hover:opacity-100 transition-opacity"
              >
                {showPassword ? (
                  <IoEyeOffOutline size={18} />
                ) : (
                  <IoEyeOutline size={18} />
                )}
              </button>
            </div>

            {mode === "signin" && (
              <div className="flex justify-end">
                <button className="text-[10px] font-medium uppercase tracking-widest text-[var(--brand-primary)] opacity-30 hover:opacity-100 transition-opacity">
                  Forgot Password?
                </button>
              </div>
            )}

            <button className="w-full py-3 bg-[var(--brand-primary)] text-white rounded-full font-bold text-md shadow-lg shadow-black/5 hover:bg-[var(--brand-secondary)] transition-all active:scale-[0.98]">
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-[1px] bg-black/20" />
            <span className="text-[9px] font-bold uppercase tracking-widest opacity-50">
              OR
            </span>
            <div className="flex-1 h-[1px] bg-black/20" />
          </div>

          {/* Social Logins */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-black/20 rounded-xl text-xs font-bold hover:bg-black/5 transition-all">
              <FcGoogle size={18} />
              <span>Google</span>
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border border-black/20 rounded-xl text-xs font-bold hover:bg-black/5 transition-all">
              <IoLogoApple size={18} />
              <span>Apple</span>
            </button>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
              className="text-[10px] font-bold text-[var(--brand-primary)] group uppercase tracking-widest"
            >
              <span className="opacity-40">
                {mode === "signin" ? "New to Elara? " : "Already joined? "}
              </span>
              <span className="pb-0.5 group-hover:opacity-60 transition-opacity">
                {mode === "signin" ? "Create Account" : "Sign In"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
