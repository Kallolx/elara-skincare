"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import SiteContainer from "@/components/SiteContainer";
import { 
  IoArrowBackOutline,
  IoSaveOutline,
  IoCheckmarkCircle,
  IoAlertCircleOutline,
  IoTrashOutline,
  IoCloseOutline
} from "react-icons/io5";

export default function NewProductPage() {
  const router = useRouter();
  const { addProduct, settings } = useStore();
  const [activeTab, setActiveTab] = useState("general");
  const [isSaved, setIsSaved] = useState(false);
  const [error, setError] = useState("");

  const categories = settings?.categories || [];
  const defaultCat = categories[0]?.name || "";
  const defaultSub = (typeof categories[0]?.subcategories[0] === 'string' ? categories[0]?.subcategories[0] : categories[0]?.subcategories[0]?.name) || "";

  const [formData, setFormData] = useState({
    name: "",
    brand: "Elara",
    price: "0",
    originalPrice: "",
    category: defaultCat,
    subcategory: defaultSub,
    image: "/products/night_serum.png",
    images: ["/products/night_serum.png"] as string[],
    sku: "",
    rating: 5,
    reviewsCount: 0,
    briefDescription: "",
    description: "",
    ingredients: "",
    routine: [] as string[],
    sizes: [] as { name: string; price: string }[],
    tags: [] as string[],
    isNew: true,
    relatedProducts: [] as string[],
    faq: [] as { question: string; answer: string }[],
    offers: [] as string[],
  });

  const selectedCategoryData = categories.find(c => c.name === formData.category);
  const availableSubcategories = selectedCategoryData?.subcategories || [];

  const handleSave = () => {
    if (!formData.name || !formData.sku) {
      setError("Name and SKU are required.");
      return;
    }

    try {
      const data: any = {
        ...formData,
        price: Number(formData.price),
        originalPrice: formData.originalPrice ? Number(formData.originalPrice) : undefined,
        sizes: formData.sizes.map(s => ({ name: s.name, price: Number(s.price) })),
        reviews: [],
      };
      
      addProduct({ id: formData.sku, ...data });
      setIsSaved(true);
      setTimeout(() => {
        router.push("/admin/products");
      }, 1500);
      setError("");
    } catch (err) {
      setError("Failed to create product. Check if SKU is unique.");
    }
  };

  const tabs = [
    { id: "general", label: "General Info" },
    { id: "content", label: "Product Story" },
    { id: "pricing", label: "Pricing & Variants" },
    { id: "media", label: "Media Assets" },
    { id: "promotions", label: "Offers & Badges" },
    { id: "faq", label: "Q&A" },
  ];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-black/5 px-6 py-4">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push("/admin/products")}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <IoArrowBackOutline size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold text-[var(--brand-primary)]">Add New Product</h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Create a fresh entry in your catalog</p>
            </div>
          </div>
          
          <button 
            onClick={handleSave}
            disabled={isSaved}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
              isSaved ? "bg-green-500 text-white" : "bg-[var(--brand-primary)] text-white shadow-lg shadow-black/10 hover:scale-105 active:scale-95"
            }`}
          >
            {isSaved ? (
              <><IoCheckmarkCircle size={16} /> Created Successfully</>
            ) : (
              <><IoSaveOutline size={16} /> Create Product</>
            )}
          </button>
        </div>
      </header>

      <SiteContainer>
        <div className="flex flex-col lg:flex-row gap-8 py-10">
          <aside className="w-full lg:w-64 shrink-0">
            <nav className="sticky top-28 space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-6 py-4 rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                    activeTab === tab.id 
                      ? "bg-white text-[var(--brand-primary)] shadow-sm border border-black/5" 
                      : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </aside>

          <main className="flex-1 max-w-4xl bg-white rounded-[2.5rem] border border-black/5 shadow-sm p-8 md:p-12">
            {error && (
              <div className="mb-8 p-4 bg-red-50 text-red-600 rounded-2xl flex items-center gap-3 text-sm font-medium">
                <IoAlertCircleOutline size={20} />
                {error}
              </div>
            )}

            <div className="space-y-12">
              {activeTab === "general" && (
                <div className="space-y-8 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Product Name</label>
                      <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none" placeholder="Velvet Cloud Cleanser..." />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">SKU Identifier</label>
                      <input type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-mono font-bold outline-none" placeholder="e.g. EL-CLN-VC-150" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Parent Category</label>
                      <select 
                        value={formData.category} 
                        onChange={e => {
                          const newCat = e.target.value;
                          const catData = categories.find(c => c.name === newCat);
                          const firstSub = (typeof catData?.subcategories[0] === 'string' ? catData?.subcategories[0] : catData?.subcategories[0]?.name) || "";
                          setFormData({...formData, category: newCat, subcategory: firstSub});
                        }} 
                        className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none"
                      >
                        {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Subcategory</label>
                      <select 
                        value={formData.subcategory} 
                        onChange={e => setFormData({...formData, subcategory: e.target.value})} 
                        className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none"
                      >
                        {availableSubcategories.map((sub: any, i: number) => {
                          const name = typeof sub === 'string' ? sub : sub.name;
                          return <option key={sub.id || i} value={name}>{name}</option>;
                        })}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Product Tags</label>
                      <button onClick={() => setFormData({...formData, tags: [...formData.tags, ""]})} className="text-[10px] font-bold text-[var(--brand-primary)] hover:underline">+ New Tag</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, i) => (
                        <div key={i} className="flex items-center bg-gray-50 border border-black/5 rounded-full pl-5 pr-2 py-2 gap-2 shadow-sm">
                          <input type="text" value={tag} onChange={e => {
                            const newTags = [...formData.tags];
                            newTags[i] = e.target.value;
                            setFormData({...formData, tags: newTags});
                          }} className="bg-transparent border-none outline-none text-[10px] font-bold w-24" placeholder="Enter tag..." />
                          <button onClick={() => setFormData({...formData, tags: formData.tags.filter((_, idx) => idx !== i)})} className="p-1 text-gray-300 hover:text-red-500"><IoCloseOutline size={16}/></button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "content" && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Marketing Tagline</label>
                    <input type="text" value={formData.briefDescription} onChange={e => setFormData({...formData, briefDescription: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Description</label>
                    <textarea rows={6} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm leading-relaxed outline-none resize-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Key Ingredients</label>
                    <textarea rows={4} value={formData.ingredients} onChange={e => setFormData({...formData, ingredients: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm leading-relaxed outline-none resize-none" />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-black/5 pb-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Usage Routine</label>
                      <button onClick={() => setFormData({...formData, routine: [...formData.routine, ""]})} className="text-[10px] font-bold text-[var(--brand-primary)]">+ Add Step</button>
                    </div>
                    <div className="space-y-4">
                      {formData.routine.map((step, i) => (
                        <div key={i} className="flex gap-4 group">
                          <div className="w-10 h-10 rounded-2xl bg-black/5 flex items-center justify-center text-[11px] font-black shrink-0 mt-1">{i + 1}</div>
                          <div className="flex-1 relative">
                            <textarea rows={2} value={step} onChange={e => {
                              const newRoutine = [...formData.routine];
                              newRoutine[i] = e.target.value;
                              setFormData({...formData, routine: newRoutine});
                            }} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-3 text-sm outline-none" placeholder="Describe this step..." />
                            <button onClick={() => setFormData({...formData, routine: formData.routine.filter((_, idx) => idx !== i)})} className="absolute -right-12 top-1/2 -translate-y-1/2 p-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                              <IoTrashOutline size={18}/>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "pricing" && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Base Price ($)</label>
                      <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Original Price ($)</label>
                      <input type="number" value={formData.originalPrice} onChange={e => setFormData({...formData, originalPrice: e.target.value})} className="w-full bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none opacity-50" />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-black/5 pb-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Product Variants & Pricing</label>
                      <button onClick={() => setFormData({...formData, sizes: [...formData.sizes, { name: "", price: formData.price }]})} className="px-5 py-2 bg-[var(--brand-primary)] text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-md">+ Add Variant</button>
                    </div>
                    <div className="space-y-3">
                      {formData.sizes.map((size, i) => (
                        <div key={i} className="flex gap-4 items-center bg-gray-50/50 p-4 rounded-2xl border border-dashed border-black/10">
                          <input type="text" value={size.name} onChange={e => {
                            const newSizes = [...formData.sizes];
                            newSizes[i].name = e.target.value;
                            setFormData({...formData, sizes: newSizes});
                          }} className="flex-1 bg-white border border-black/5 rounded-xl px-4 py-2.5 text-xs font-bold outline-none" placeholder="Size Name" />
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-[10px]">$</span>
                            <input type="number" value={size.price} onChange={e => {
                              const newSizes = [...formData.sizes];
                              newSizes[i].price = e.target.value;
                              setFormData({...formData, sizes: newSizes});
                            }} className="w-24 bg-white border border-black/5 rounded-xl pl-8 pr-4 py-2.5 text-xs font-bold outline-none" placeholder="Price" />
                          </div>
                          <button onClick={() => setFormData({...formData, sizes: formData.sizes.filter((_, idx) => idx !== i)})} className="p-2 text-gray-300 hover:text-red-500 transition-colors"><IoTrashOutline size={18}/></button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "promotions" && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-black/5 pb-2">
                      <div>
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Promotional Badges</label>
                        <p className="text-[10px] text-gray-400 mt-1 ml-1">Labels that appear next to the price.</p>
                      </div>
                      <button onClick={() => setFormData({...formData, offers: [...formData.offers, ""]})} className="text-[10px] font-bold text-[var(--brand-primary)]">+ Add Badge</button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {formData.offers.map((offer, i) => (
                        <div key={i} className="flex items-center bg-[#C1FF00] rounded-full pl-5 pr-2 py-2 gap-2 shadow-sm">
                          <input type="text" value={offer} onChange={e => {
                            const newOffers = [...formData.offers];
                            newOffers[i] = e.target.value;
                            setFormData({...formData, offers: newOffers});
                          }} className="bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest w-32 text-black" placeholder="e.g. Free Shipping" />
                          <button onClick={() => setFormData({...formData, offers: formData.offers.filter((_: any, idx: number) => idx !== i)})} className="p-1 text-black/40 hover:text-red-500"><IoCloseOutline size={16}/></button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "media" && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Main Image URL</label>
                    <div className="flex gap-8 items-start">
                      <input type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="flex-1 bg-gray-50 border border-black/5 rounded-2xl px-6 py-4 text-sm outline-none" />
                      <div className="w-32 h-32 rounded-[2rem] bg-gray-50 border border-black/5 overflow-hidden shadow-inner shrink-0 group relative">
                        <img src={formData.image} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-black/5 pb-2">
                      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Gallery Images</label>
                      <button onClick={() => setFormData({...formData, images: [...formData.images, ""]})} className="text-[10px] font-bold text-[var(--brand-primary)]">+ Add More</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {formData.images.map((img, i) => (
                        <div key={i} className="flex gap-4 items-center p-4 bg-gray-50 rounded-2xl border border-black/5 relative group">
                          <div className="w-16 h-16 rounded-xl bg-white overflow-hidden shadow-sm shrink-0">
                            <img src={img} className="w-full h-full object-cover" />
                          </div>
                          <input type="text" value={img} onChange={e => {
                            const newImgs = [...formData.images];
                            newImgs[i] = e.target.value;
                            setFormData({...formData, images: newImgs});
                          }} className="flex-1 bg-transparent border-none outline-none text-[10px] font-mono" placeholder="Image URL..." />
                          <button onClick={() => setFormData({...formData, images: formData.images.filter((_, idx) => idx !== i)})} className="p-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                            <IoCloseOutline size={18}/>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "faq" && (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--brand-primary)]">Product Q&A</h2>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Anticipate customer questions.</p>
                    </div>
                    <button onClick={() => setFormData({...formData, faq: [...formData.faq, { question: "", answer: "" }]})} className="px-6 py-3 bg-[var(--brand-primary)] text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-black/10">Add Question</button>
                  </div>

                  <div className="space-y-6">
                    {formData.faq.map((item, i) => (
                      <div key={i} className="p-8 bg-gray-50 rounded-[2rem] border border-black/5 space-y-6 relative group">
                        <button onClick={() => setFormData({...formData, faq: formData.faq.filter((_, idx) => idx !== i)})} className="absolute top-6 right-6 p-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <IoTrashOutline size={18}/>
                        </button>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">Question {i+1}</label>
                          <input type="text" value={item.question} onChange={e => {
                            const newFaq = [...formData.faq];
                            newFaq[i].question = e.target.value;
                            setFormData({...formData, faq: newFaq});
                          }} className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-sm font-bold outline-none shadow-sm" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">Answer</label>
                          <textarea rows={3} value={item.answer} onChange={e => {
                            const newFaq = [...formData.faq];
                            newFaq[i].answer = e.target.value;
                            setFormData({...formData, faq: newFaq});
                          }} className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-sm leading-relaxed outline-none shadow-sm resize-none" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>
      </SiteContainer>
    </div>
  );
}
