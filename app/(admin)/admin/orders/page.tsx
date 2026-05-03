"use client";

import React, { useState } from "react";
import { 
  IoSearchOutline, 
  IoFilterOutline, 
  IoChevronDownOutline, 
  IoEyeOutline, 
  IoPrintOutline,
  IoEllipsisVertical,
  IoEllipsisHorizontal
} from "react-icons/io5";

const mockOrders = [
  { id: "ORD-7241", customer: "Sarah Johnson", email: "sarah.j@example.com", date: "May 02, 2026", total: 124.00, status: "Processing", items: 3 },
  { id: "ORD-7240", customer: "Michael Chen", email: "m.chen@example.com", date: "May 02, 2026", total: 85.50, status: "Shipped", items: 2 },
  { id: "ORD-7239", customer: "Emma Wilson", email: "emma.w@example.com", date: "May 01, 2026", total: 210.00, status: "Delivered", items: 5 },
  { id: "ORD-7238", customer: "James Miller", email: "james.m@example.com", date: "Apr 30, 2026", total: 45.00, status: "Cancelled", items: 1 },
  { id: "ORD-7237", customer: "Olivia Davis", email: "olivia.d@example.com", date: "Apr 30, 2026", total: 156.20, status: "Processing", items: 4 },
  { id: "ORD-7236", customer: "William Brown", email: "w.brown@example.com", date: "Apr 29, 2026", total: 92.00, status: "Delivered", items: 2 },
  { id: "ORD-7235", customer: "Sophia Taylor", email: "sophia.t@example.com", date: "Apr 28, 2026", total: 68.40, status: "Shipped", items: 1 },
];

const statusStyles: Record<string, string> = {
  Processing: "bg-blue-50 text-blue-600 border-blue-100",
  Shipped: "bg-purple-50 text-purple-600 border-purple-100",
  Delivered: "bg-green-50 text-green-600 border-green-100",
  Cancelled: "bg-red-50 text-red-600 border-red-100",
};

export default function AdminOrders() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6 md:space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--brand-primary)]">Orders</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">Manage and track your customer orders.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-black/5 rounded-full text-sm font-bold shadow-sm hover:bg-black/[0.02] transition-all">
            <IoPrintOutline size={18} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-2 bg-white rounded-2xl md:rounded-3xl border border-black/[0.03] shadow-sm">
        <div className="relative w-full md:w-96 group">
          <IoSearchOutline className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[var(--brand-primary)] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent pl-14 pr-6 py-3 md:py-4 text-sm font-medium outline-none"
          />
        </div>
        
        <div className="flex items-center gap-2 pr-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-black/[0.02] text-xs font-bold text-gray-500 hover:bg-black/[0.05] transition-all">
            <IoFilterOutline size={16} />
            <span>Filters</span>
          </button>
          <div className="hidden md:block h-8 w-[1px] bg-black/5" />
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-black/[0.02] text-xs font-bold text-gray-500 hover:bg-black/[0.05] transition-all">
            <span className="whitespace-nowrap">Last 30 Days</span>
            <IoChevronDownOutline size={14} />
          </button>
        </div>
      </div>

      {/* Orders View */}
      <div className="bg-white rounded-2xl md:rounded-[2.5rem] border border-black/[0.03] overflow-hidden shadow-sm">
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-black/[0.01] border-b border-black/[0.03]">
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Order ID</th>
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Customer</th>
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Date</th>
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Total</th>
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-10 py-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.03]">
              {mockOrders.map((order) => (
                <tr key={order.id} className="hover:bg-black/[0.01] transition-colors group">
                  <td className="px-10 py-6">
                    <span className="text-sm font-bold tracking-tight text-[var(--brand-primary)]">#{order.id}</span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">{order.customer}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{order.email}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-sm font-medium text-gray-500">{order.date}</td>
                  <td className="px-10 py-6">
                    <span className="text-sm font-bold text-[var(--brand-primary)]">${order.total.toFixed(2)}</span>
                    <span className="text-[10px] font-bold text-gray-400 ml-2">({order.items} items)</span>
                  </td>
                  <td className="px-10 py-6">
                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border w-fit ${statusStyles[order.status]}`}>
                      {order.status}
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-3 rounded-xl bg-black/[0.03] text-gray-500 hover:bg-[var(--brand-primary)] hover:text-white transition-all">
                        <IoEyeOutline size={18} />
                      </button>
                      <button className="p-3 rounded-xl bg-black/[0.03] text-gray-500 hover:bg-black/[0.08] transition-all">
                        <IoEllipsisHorizontal size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-black/[0.03]">
          {mockOrders.map((order) => (
            <div key={order.id} className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-tight text-[var(--brand-primary)]">#{order.id}</span>
                <div className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border ${statusStyles[order.status]}`}>
                  {order.status}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-sm font-bold">{order.customer}</span>
                  <span className="text-[10px] font-bold text-gray-400 truncate max-w-[150px]">{order.email}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[var(--brand-primary)]">${order.total.toFixed(2)}</p>
                  <p className="text-[10px] font-bold text-gray-400 mt-0.5">{order.date}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{order.items} items</span>
                <div className="flex gap-2">
                  <button className="p-2.5 rounded-lg bg-gray-50 text-gray-400">
                    <IoEyeOutline size={18} />
                  </button>
                  <button className="p-2.5 rounded-lg bg-gray-50 text-gray-400">
                    <IoEllipsisVertical size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Pagination */}
        <div className="p-6 md:p-8 border-t border-black/[0.03] flex flex-col md:flex-row items-center justify-between gap-4 bg-black/[0.01]">
          <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">Showing 7 orders</span>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-white border border-black/5 text-xs font-bold text-gray-400 cursor-not-allowed">Prev</button>
            <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold shadow-lg shadow-[var(--brand-primary)]/10">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
