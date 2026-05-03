"use client";

import React, { useState, useEffect } from "react";
import { useStore } from "@/context/StoreContext";
import {
  IoSaveOutline,
  IoImageOutline,
  IoVideocamOutline,
  IoColorPaletteOutline,
  IoDesktopOutline,
  IoCheckmarkCircle,
  IoChevronDownOutline,
} from "react-icons/io5";

export default function AdminStorefront() {
  const { settings, updateSettings, products } = useStore();
  const [formData, setFormData] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("branding");

  useEffect(() => {
    if (settings) setFormData(settings);
  }, [settings]);

  const handleSave = () => {
    setIsSaving(true);
    updateSettings(formData);
    setTimeout(() => setIsSaving(false), 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleColorChange = (
    key: keyof typeof formData.colors,
    value: string,
  ) => {
    setFormData({ ...formData, colors: { ...formData.colors, [key]: value } });
  };

  const tabs = [
    { id: "branding", name: "Identity", icon: <IoColorPaletteOutline /> },
    { id: "hero", name: "Hero", icon: <IoDesktopOutline /> },
    { id: "promo", name: "Promotion", icon: <IoVideocamOutline /> },
    { id: "featured", name: "Grid", icon: <IoImageOutline /> },
  ];

  return (
    <div className="space-y-6 md:space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-black/[0.05] pb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--brand-primary)]">
            Storefront
          </h1>
          <p className="text-sm text-gray-400 font-medium mt-0.5">
            Customize your site's visual identity.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-bold shadow-lg transition-all duration-300 active:scale-95 ${isSaving ? "bg-green-500 text-white shadow-green-500/20" : "bg-[var(--brand-primary)] text-white hover:opacity-90 shadow-[var(--brand-primary)]/20"}`}
        >
          {isSaving ? (
            <IoCheckmarkCircle size={18} />
          ) : (
            <IoSaveOutline size={18} />
          )}
          <span>{isSaving ? "Saved" : "Save Changes"}</span>
        </button>
      </div>

      {/* Responsive Tabs */}
      <div className="flex items-center gap-1 bg-gray-100/50 p-1 rounded-2xl w-full md:w-fit border border-black/[0.03] overflow-x-auto no-scrollbar flex-nowrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all duration-200 min-w-max ${
              activeTab === tab.id
                ? "bg-white text-[var(--brand-primary)] shadow-md"
                : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {tab.icon}
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {activeTab === "branding" && (
          <div className="space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-2xl border border-black/[0.05] shadow-sm">
              <h2 className="text-lg font-bold mb-8">Identity & Colors</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                <div className="space-y-6">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Store Logo
                  </label>
                  <div className="flex flex-col sm:flex-row items-center gap-4 p-4 md:p-6 bg-gray-50 rounded-2xl border border-black/[0.03]">
                    <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center p-4 border border-black/5 shadow-sm shrink-0">
                      <img
                        src={formData.logo}
                        alt="Logo"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <input
                      name="logo"
                      value={formData.logo}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-black/10 py-2 text-sm outline-none focus:border-[var(--brand-primary)] transition-all"
                      placeholder="Logo URL..."
                    />
                  </div>
                </div>
                <div className="space-y-6">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                    Color Palette
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {Object.entries(formData.colors).map(([key, value]) => (
                      <div
                        key={key}
                        className="p-4 bg-gray-50 rounded-2xl border border-black/[0.03] flex flex-col gap-3"
                      >
                        <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                          {key}
                        </span>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={value}
                            onChange={(e) =>
                              handleColorChange(key as any, e.target.value)
                            }
                            className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none"
                          />
                          <span className="text-[9px] font-mono font-bold uppercase">
                            {value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "hero" && (
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-black/[0.05] shadow-sm">
            <h2 className="text-lg font-bold mb-8">Hero Configuration</h2>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Video Source URL
                  </label>
                  <input
                    name="heroVideo"
                    value={formData.heroVideo}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-black/5 rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 ring-[var(--brand-primary)]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Main Heading
                  </label>
                  <input
                    name="heroTitle"
                    value={formData.heroTitle}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-black/5 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:ring-2 ring-[var(--brand-primary)]/10"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Button Text
                  </label>
                  <input
                    name="heroCTA"
                    value={formData.heroCTA}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-black/5 rounded-2xl px-5 py-4 text-sm outline-none"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">
                  Preview
                </label>
                <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl relative">
                  <video
                    key={formData.heroVideo}
                    autoPlay
                    loop
                    muted
                    src={formData.heroVideo}
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 bg-gradient-to-t from-black/80 via-transparent to-transparent">
                    <p className="text-white font-bold text-xl md:text-2xl leading-tight line-clamp-2">
                      {formData.heroTitle}
                    </p>
                    <div className="mt-4 px-6 py-2 bg-white text-black rounded-full text-[10px] font-bold uppercase tracking-widest w-fit shadow-xl">
                      {formData.heroCTA}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs follow same responsive logic */}
        {activeTab === "promo" && (
          <div className="bg-white p-6 md:p-10 rounded-2xl border border-black/[0.05] shadow-sm space-y-8">
            <div className="mb-2">
              <h2 className="text-xl font-bold tracking-tight mb-2">Promotional Spotlight</h2>
              <p className="text-sm text-gray-400 font-medium">Select a flagship product to feature in the main promotional banner.</p>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Featured Product</label>
                  <select 
                    name="promoProductId" 
                    value={formData.promoProductId} 
                    onChange={handleChange} 
                    className="w-full bg-gray-50 border border-black/5 rounded-2xl px-5 py-4 text-sm font-bold outline-none focus:ring-2 ring-[var(--brand-primary)]/10"
                  >
                    {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.category})</option>)}
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Key Selling Points</label>
                  <div className="space-y-3">
                    {formData.promoFeatures.map((f, i) => (
                      <div key={i} className="flex gap-2">
                        <div className="w-12 h-12 rounded-xl bg-gray-50 border border-black/5 flex items-center justify-center shrink-0">
                          <span className="text-xs font-bold text-gray-300">#{i+1}</span>
                        </div>
                        <input 
                          value={f.text} 
                          onChange={(e) => {
                            const next = [...formData.promoFeatures];
                            next[i].text = e.target.value;
                            setFormData({...formData, promoFeatures: next});
                          }} 
                          className="flex-1 bg-gray-50 border border-black/5 rounded-xl px-5 py-3 text-sm outline-none" 
                          placeholder="Enter a key feature..."
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Banner Preview</label>
                {(() => {
                  const p = products.find(prod => prod.id === formData.promoProductId);
                  return (
                    <div className="aspect-[16/9] rounded-3xl overflow-hidden relative shadow-2xl border border-black/5 group">
                      <img src={p?.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center p-8 md:p-12">
                        <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">{p?.category}</p>
                        <h3 className="text-white text-2xl md:text-3xl font-bold leading-tight mb-8 max-w-sm">{p?.name}</h3>
                        <div className="flex gap-3">
                          <div className="px-6 py-3 bg-white text-black rounded-full text-[10px] font-bold uppercase tracking-widest shadow-xl">Add to Cart</div>
                          <div className="px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-[10px] font-bold uppercase tracking-widest">Details</div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {activeTab === "featured" && (
          <div className="bg-white p-6 md:p-10 rounded-2xl border border-black/[0.05] shadow-sm">
            <div className="mb-10">
              <h2 className="text-xl font-bold tracking-tight mb-2">
                Landing Collection Grid
              </h2>
              <p className="text-sm text-gray-400 font-medium">
                Arrange the products that appear in the large "Featured" section
                of your homepage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* The Big One (Hero Slot) */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <span className="text-[10px] font-bold text-[var(--brand-primary)] uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C1FF00]" />
                    Primary Landing Product (BIG CARD)
                  </span>
                </div>
                {(() => {
                  const id = formData.featuredProductIds[0];
                  const p = products.find((prod) => prod.id === id);
                  return (
                    <div className="relative aspect-[16/9] rounded-3xl overflow-hidden border-2 border-[var(--brand-primary)] shadow-xl group">
                      {p?.image && (
                        <img
                          src={p.image}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          alt=""
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 md:p-10 flex flex-col justify-end">
                        <p className="text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">
                          {p?.category || "Select a product"}
                        </p>
                        <h3 className="text-white text-xl md:text-3xl font-bold mb-8">
                          {p?.name || "No Product Selected"}
                        </h3>
                        <div className="relative">
                          <select
                            value={id}
                            onChange={(e) => {
                              const next = [...formData.featuredProductIds];
                              next[0] = e.target.value;
                              setFormData({
                                ...formData,
                                featuredProductIds: next,
                              });
                            }}
                            className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-4 text-sm font-bold text-white outline-none cursor-pointer hover:bg-white/20 transition-all appearance-none"
                          >
                            {products.map((prod) => (
                              <option
                                key={prod.id}
                                value={prod.id}
                                className="text-black"
                              >
                                {prod.name}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-white/40">
                            <IoChevronDownOutline size={18} />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Side Slots */}
              <div className="space-y-6">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-2">
                  Supporting Slots
                </span>
                <div className="grid grid-cols-1 gap-4">
                  {formData.featuredProductIds.slice(1).map((id, index) => {
                    const realIndex = index + 1;
                    const p = products.find((prod) => prod.id === id);
                    return (
                      <div
                        key={realIndex}
                        className="p-4 bg-gray-50 rounded-2xl border border-black/[0.03] flex items-center gap-4 group hover:bg-white hover:shadow-md transition-all"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-black/5 bg-white">
                          {p?.image && (
                            <img
                              src={p.image}
                              className="w-full h-full object-cover"
                              alt=""
                            />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                            Slot {realIndex}
                          </span>
                          <select
                            value={id}
                            onChange={(e) => {
                              const next = [...formData.featuredProductIds];
                              next[realIndex] = e.target.value;
                              setFormData({
                                ...formData,
                                featuredProductIds: next,
                              });
                            }}
                            className="w-full bg-transparent border-none p-0 text-xs font-bold outline-none cursor-pointer text-[var(--brand-primary)] truncate"
                          >
                            {products.map((prod) => (
                              <option key={prod.id} value={prod.id}>
                                {prod.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
