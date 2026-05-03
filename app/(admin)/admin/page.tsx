"use client";

import React from "react";
import { useStore } from "@/context/StoreContext";
import { 
  IoCubeOutline, 
  IoListOutline, 
  IoCartOutline, 
  IoEyeOutline, 
  IoTrendingUpOutline,
  IoArrowUpOutline,
  IoArrowDownOutline
} from "react-icons/io5";

export default function AdminDashboard() {
  const { products } = useStore();

  const weeklyViews = [
    { day: "Mon", value: 45, growth: "+12%" },
    { day: "Tue", value: 60, growth: "+15%" },
    { day: "Wed", value: 90, growth: "+20%" },
    { day: "Thu", value: 75, growth: "-5%" },
    { day: "Fri", value: 100, growth: "+10%" },
    { day: "Sat", value: 120, growth: "+25%" },
    { day: "Sun", value: 85, growth: "-12%" },
  ];
  const maxView = Math.max(...weeklyViews.map(v => v.value));

  const stats = [
    { title: "Total Revenue", value: "$12,840", icon: <IoTrendingUpOutline size={24} />, trend: "+12.5%", isPositive: true, color: "bg-blue-500" },
    { title: "Products Sold", value: "842", icon: <IoCubeOutline size={24} />, trend: "+5.2%", isPositive: true, color: "bg-purple-500" },
    { title: "Active Orders", value: "24", icon: <IoCartOutline size={24} />, trend: "-2.4%", isPositive: false, color: "bg-orange-500" },
    { title: "Store Views", value: "4.2k", icon: <IoEyeOutline size={24} />, trend: "+18.3%", isPositive: true, color: "bg-green-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--brand-primary)]">Store Overview</h1>
          <p className="text-sm text-gray-400 font-medium mt-0.5">Quick summary of your store's performance.</p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-black/[0.05] shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color} text-white flex items-center justify-center`}>
                {stat.icon}
              </div>
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${stat.isPositive ? "text-green-600 bg-green-50 border-green-100" : "text-red-600 bg-red-50 border-red-100"}`}>
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-[var(--brand-primary)] tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart Card */}
        <div className="lg:col-span-2 bg-white p-8 rounded-xl border border-black/[0.05] shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold text-[var(--brand-primary)]">Weekly Traffic</h2>
            </div>
          </div>
          
          <div className="flex-1 flex items-end justify-between gap-3 min-h-[250px] mt-4 px-2 pb-2 relative border-b border-black/[0.03]">
            {weeklyViews.map((item) => {
              const heightPercent = (item.value / maxView) * 100;
              return (
                <div key={item.day} className="flex flex-col items-center gap-4 flex-1 group">
                  <div className="relative w-full flex flex-col items-center">
                    <div 
                      className="w-full max-w-[40px] bg-black/[0.03] group-hover:bg-[var(--brand-primary)] rounded-lg transition-all duration-300 relative"
                      style={{ height: `${(heightPercent / 100) * 250}px` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Products Card */}
        <div className="bg-white p-8 rounded-xl border border-black/[0.05] shadow-sm">
          <h2 className="text-lg font-bold text-[var(--brand-primary)] mb-6">Best Sellers</h2>
          <div className="space-y-4">
            {products.slice(0, 5).map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-black/5 flex-shrink-0">
                  <img src={p.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-[var(--brand-primary)] truncate">{p.name}</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">{p.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-[var(--brand-primary)]">${p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
