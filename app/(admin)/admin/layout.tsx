"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  IoHomeOutline, 
  IoCubeOutline, 
  IoListOutline, 
  IoSettingsOutline,
  IoMenuOutline,
  IoCloseOutline,
  IoLogOutOutline,
  IoCartOutline
} from "react-icons/io5";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Overview", href: "/admin", icon: <IoHomeOutline size={18} /> },
    { name: "Products", href: "/admin/products", icon: <IoCubeOutline size={18} /> },
    { name: "Categories", href: "/admin/categories", icon: <IoListOutline size={18} /> },
    { name: "Orders", href: "/admin/orders", icon: <IoCartOutline size={18} /> },
    { name: "Storefront", href: "/admin/storefront", icon: <IoSettingsOutline size={18} /> },
  ];

  const NavItems = () => (
    <div className="space-y-1">
      {navLinks.map((link) => {
        const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== "/admin");
        return (
          <Link
            key={link.name}
            href={link.href}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              isActive 
                ? "bg-[var(--brand-primary)] text-white" 
                : "text-gray-500 hover:bg-black/5 hover:text-[var(--brand-primary)]"
            }`}
          >
            <span className={`${isActive ? "text-white" : "text-gray-400"}`}>
              {link.icon}
            </span>
            <span>{link.name}</span>
          </Link>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--brand-background)] flex text-[var(--brand-primary)]" style={{ fontFamily: "var(--font-outfit)" }}>
      
      {/* Mobile Sidebar Overlay */}
      <div 
        className={`fixed inset-0 bg-black/20 z-[100] lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-[101] h-screen w-64 bg-gray-50 border-r border-black/[0.05] flex flex-col transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-16 flex items-center px-6 border-b border-black/[0.05]">
          <Link href="/admin" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[var(--brand-primary)] flex items-center justify-center text-white">
              <IoCubeOutline size={18} />
            </div>
            <span className="font-bold text-base tracking-tight text-[var(--brand-primary)]">Elara Admin</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 overflow-y-auto">
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 mb-4 block px-2">Menu</span>
          <NavItems />
        </nav>

        <div className="p-4 mt-auto border-t border-black/[0.05]">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-4 py-2.5 text-gray-400 rounded-xl text-sm font-semibold hover:bg-red-50 hover:text-red-500 transition-all duration-200"
          >
            <IoLogOutOutline size={18} />
            <span>Exit Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        
        {/* Admin Header */}
        <header className="h-16 bg-white border-b border-black/[0.05] flex items-center justify-between px-6 lg:px-8 sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <button 
              className="lg:hidden p-2 rounded-xl bg-gray-50 border border-black/[0.05]"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <IoMenuOutline size={20} />
            </button>
            <div className="hidden lg:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gray-400">
              <span>Admin</span>
              <span className="text-gray-200">/</span>
              <span className="text-[var(--brand-primary)]">{pathname.split("/").pop() || "Overview"}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold leading-none">Admin</span>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary)] text-white flex items-center justify-center text-xs font-bold">
              AD
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
