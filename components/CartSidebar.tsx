"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { IoCloseOutline, IoAddOutline, IoRemoveOutline, IoTrashOutline } from "react-icons/io5";
import Image from "next/image";

export default function CartSidebar() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeItem, totalAmount, totalItems } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[200]">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--brand-primary)]" style={{ fontFamily: "var(--font-heading)" }}>Your Cart</h2>
            <p className="text-sm text-[var(--brand-secondary)] opacity-60">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full hover:bg-black/5 transition-colors"
          >
            <IoCloseOutline size={28} />
          </button>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mb-4">
                <IoTrashOutline size={32} className="opacity-20" />
              </div>
              <h3 className="text-xl font-bold mb-2">Cart is empty</h3>
              <p className="text-[var(--brand-secondary)] opacity-60">Looks like you haven't added anything yet.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-8 py-3 bg-[var(--brand-primary)] text-white rounded-full font-bold"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="relative w-24 h-24 bg-black/5 rounded-2xl overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">{item.category}</span>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600"
                      >
                        <IoTrashOutline size={16} />
                      </button>
                    </div>
                    <h4 className="font-bold text-[var(--brand-primary)] leading-tight">{item.name}</h4>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-full px-2 py-1 gap-4 bg-black/5">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-0.5 hover:bg-white rounded-full transition-colors"
                      >
                        <IoRemoveOutline size={14} />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-0.5 hover:bg-white rounded-full transition-colors"
                      >
                        <IoAddOutline size={14} />
                      </button>
                    </div>
                    <span className="font-bold text-[var(--brand-primary)]">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="opacity-60">Subtotal</span>
                <span className="font-bold">${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="opacity-60">Shipping</span>
                <span className="font-bold text-yellow-500">Free</span>
              </div>
              <div className="pt-2 flex justify-between text-xl font-bold border-t">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
            
            <Link 
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="block w-full"
            >
              <button className="w-full py-4 bg-[var(--brand-primary)] text-white rounded-full font-bold text-lg transition-all hover:bg-[var(--brand-secondary)] active:scale-[0.98]">
                Checkout Now
              </button>
            </Link>
            <p className="text-[10px] text-center opacity-40 uppercase tracking-widest font-bold">Secure Checkout • 30 Day Returns</p>
          </div>
        )}
      </div>
    </div>
  );
}
