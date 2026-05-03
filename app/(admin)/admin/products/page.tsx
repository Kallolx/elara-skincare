"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { 
  IoAddOutline, 
  IoPencilOutline, 
  IoTrashOutline, 
  IoSearchOutline,
} from "react-icons/io5";

export default function AdminProducts() {
  const router = useRouter();
  const { products, deleteProduct } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.subcategory && p.subcategory.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[var(--brand-primary)] tracking-tight">Inventory</h1>
          <p className="text-sm text-gray-400 font-medium">Manage your boutique product catalog.</p>
        </div>
        <button 
          onClick={() => router.push("/admin/products/new")}
          className="flex items-center justify-center gap-2 px-8 py-4 bg-[var(--brand-primary)] text-white rounded-2xl text-[11px] font-bold uppercase tracking-widest shadow-xl shadow-black/10 hover:scale-105 active:scale-95 transition-all"
        >
          <IoAddOutline size={20} />
          Add Product
        </button>
      </div>

      {/* Filters & Search */}
      <div className="p-1 bg-white border border-black/5 rounded-2xl shadow-sm overflow-hidden flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative group">
          <IoSearchOutline className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[var(--brand-primary)] transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search by name, category, or subcategory..." 
            className="w-full pl-14 pr-6 py-4 bg-transparent text-sm font-medium outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Product List - Desktop Table */}
      <div className="hidden lg:block bg-white border border-black/5 rounded-[2.5rem] shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 border-b border-black/5">
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Product</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">SKU</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Category</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Price</th>
              <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="group hover:bg-gray-50/30 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-100 border border-black/5 overflow-hidden shadow-inner">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--brand-primary)]">{product.name}</div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">{product.brand}</div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-xs font-mono font-bold text-gray-400">{product.sku}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-tighter text-[var(--brand-primary)]">{product.category}</span>
                    <span className="text-[10px] text-gray-400 font-bold">{product.subcategory || "No Subcategory"}</span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-sm font-bold text-[var(--brand-primary)]">${product.price}</span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => router.push(`/admin/products/${product.id}`)}
                      className="p-3 bg-white border border-black/5 rounded-xl text-gray-400 hover:text-[var(--brand-primary)] hover:shadow-md transition-all"
                    >
                      <IoPencilOutline size={18} />
                    </button>
                    <button 
                      onClick={() => { if(confirm("Are you sure?")) deleteProduct(product.id); }}
                      className="p-3 bg-white border border-black/5 rounded-xl text-gray-400 hover:text-red-500 hover:shadow-md transition-all"
                    >
                      <IoTrashOutline size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="p-6 bg-white border border-black/5 rounded-[2rem] shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gray-100 overflow-hidden shrink-0 shadow-inner border border-black/5">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[var(--brand-primary)] truncate">{product.name}</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{product.sku}</div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-black/5">
              <div className="text-sm font-bold text-[var(--brand-primary)]">${product.price}</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => router.push(`/admin/products/${product.id}`)}
                  className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-[var(--brand-primary)] transition-all"
                >
                  <IoPencilOutline size={18} />
                </button>
                <button 
                  onClick={() => { if(confirm("Are you sure?")) deleteProduct(product.id); }}
                  className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-red-500 transition-all"
                >
                  <IoTrashOutline size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="py-24 text-center bg-white border border-black/5 rounded-[3rem]">
          <p className="text-sm font-bold text-gray-300 uppercase tracking-widest">No products found in catalog.</p>
        </div>
      )}
    </div>
  );
}
