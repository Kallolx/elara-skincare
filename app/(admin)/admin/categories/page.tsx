"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useStore } from "@/context/StoreContext";
import { 
  IoAddOutline, 
  IoPencilOutline, 
  IoTrashOutline, 
  IoEllipsisHorizontal,
  IoCloseOutline,
  IoCheckmarkCircle
} from "react-icons/io5";

const iconMap: Record<string, React.JSX.Element> = {
  // ... existing icon mapping ...
};

export default function AdminCategories() {
  const { settings, updateSettings } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    image: "/categories/serums.png",
    subcategories: [] as { id: string; name: string }[]
  });
  const [newSubName, setNewSubName] = useState("");

  const categories = settings?.categories || [];

  const openModal = (cat?: any) => {
    if (cat) {
      setEditingCategory(cat);
      setFormData({
        name: cat.name,
        image: cat.image,
        subcategories: (cat.subcategories || []).map((s: any) => typeof s === 'string' ? { id: `sub-${Math.random()}`, name: s } : s)
      });
    } else {
      setEditingCategory(null);
      setFormData({ name: "", image: "/categories/serums.png", subcategories: [] });
    }
    setIsModalOpen(true);
  };

  const handleAddSub = () => {
    if (!newSubName.trim()) return;
    setFormData({
      ...formData,
      subcategories: [...formData.subcategories, { id: `sub-${Date.now()}`, name: newSubName.trim() }]
    });
    setNewSubName("");
  };

  const removeSub = (idx: number) => {
    const newSubs = [...formData.subcategories];
    newSubs.splice(idx, 1);
    setFormData({ ...formData, subcategories: newSubs });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newCat = {
      id: editingCategory ? editingCategory.id : `cat-${Date.now()}`,
      name: formData.name,
      image: formData.image,
      subcategories: formData.subcategories
    };
    const updatedCategories = editingCategory 
      ? categories.map(c => c.id === editingCategory.id ? newCat : c)
      : [...categories, newCat];
    updateSettings({ categories: updatedCategories });
    setIsModalOpen(false);
  };

  const deleteCategory = (id: string) => {
    updateSettings({ categories: categories.filter(c => c.id !== id) });
  };

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--brand-primary)]">Categories</h1>
          <p className="text-sm text-gray-400 font-medium mt-0.5">Manage your store's taxonomy and subcategories.</p>
        </div>
        <button onClick={() => openModal()} className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-[var(--brand-primary)] text-white rounded-full text-sm font-bold shadow-sm hover:opacity-90 active:scale-95 transition-all">
          <IoAddOutline size={18} />
          <span>New Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-white rounded-2xl border border-black/[0.05] overflow-hidden shadow-sm flex flex-col">
            <div className="relative h-40 md:h-48 overflow-hidden">
              <Image src={cat.image || "/categories/serums.png"} alt={cat.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-3 right-3 flex gap-2">
                <button onClick={() => openModal(cat)} className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-[var(--brand-primary)] hover:bg-white transition-all"><IoPencilOutline size={18} /></button>
                <button onClick={() => deleteCategory(cat.id)} className="w-9 h-9 rounded-xl bg-white/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-red-500 hover:bg-white transition-all"><IoTrashOutline size={18} /></button>
              </div>
              <div className="absolute bottom-4 left-6">
                <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">{cat.name}</h2>
              </div>
            </div>
            <div className="p-4 md:p-6 flex-1 flex flex-col">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-4">Subcategories</span>
              <div className="flex flex-wrap gap-1.5">
                {(cat.subcategories || []).map((sub: any, idx: number) => {
                  const subName = typeof sub === 'string' ? sub : sub.name;
                  return (
                    <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-lg text-[10px] font-bold text-gray-600 border border-black/[0.03]">
                      <span>{subName}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-0 md:p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full h-full md:h-auto md:max-w-lg bg-white md:rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-black/5">
            <div className="p-6 md:p-8 border-b border-black/5 flex justify-between items-center bg-white sticky top-0 z-10">
              <h2 className="text-lg md:text-xl font-bold tracking-tight">{editingCategory ? "Edit Category" : "New Category"}</h2>
              <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors"><IoCloseOutline size={22} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-gray-50/30">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Category Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white border border-black/5 rounded-xl px-4 py-3 text-sm font-bold outline-none shadow-sm focus:ring-2 ring-[var(--brand-primary)]/10" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Image URL</label>
                    <input required type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-white border border-black/5 rounded-xl px-4 py-3 text-sm outline-none shadow-sm focus:ring-2 ring-[var(--brand-primary)]/10" />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 block">Subcategories</label>
                  <div className="space-y-2">
                    {formData.subcategories.map((sub, idx) => (
                      <div key={sub.id} className="flex items-center justify-between p-3 bg-white rounded-xl border border-black/5 shadow-sm">
                        <span className="text-sm font-semibold">{sub.name}</span>
                        <button type="button" onClick={() => removeSub(idx)} className="text-red-400 hover:text-red-500 p-1"><IoTrashOutline size={18} /></button>
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <input type="text" value={newSubName} onChange={e => setNewSubName(e.target.value)} placeholder="Add subcategory..." className="flex-1 bg-white border border-black/5 rounded-xl px-4 py-3 text-sm outline-none shadow-sm" onKeyDown={e => e.key === "Enter" && (e.preventDefault(), handleAddSub())} />
                      <button type="button" onClick={handleAddSub} className="w-12 bg-[var(--brand-primary)] text-white rounded-xl flex items-center justify-center hover:opacity-90 shadow-lg shadow-[var(--brand-primary)]/10"><IoAddOutline size={22} /></button>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-end gap-3 sticky bottom-0 bg-transparent mt-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2.5 rounded-xl text-sm font-bold text-gray-400 hover:bg-gray-50 transition-colors">Cancel</button>
                  <button type="submit" className="flex-1 md:flex-none px-8 py-3 bg-[var(--brand-primary)] text-white rounded-full text-sm font-bold shadow-lg shadow-[var(--brand-primary)]/10 hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                    <IoCheckmarkCircle size={18} />
                    <span>Save Category</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
