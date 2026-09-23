"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { requestPublication } from "@/lib/admin-publication";
import { DEFAULT_DISH_IMAGE, getDishImageUrl } from "@/lib/dish-image";
import { Plus, Edit, Trash2, Eye, EyeOff, Flame, Loader2, X, Save } from "lucide-react";
import type { Category, MenuItem, ItemVariant } from "@/types/supabase";

export default function AdminMenuPage() {
  const supabase = createClient();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const publish = async () => {
    try {
      await requestPublication();
      setNotice({ type: "success", text: "Modification enregistrée. Publication du site lancée ; elle sera visible dans quelques minutes." });
    } catch (error) {
      setNotice({ type: "error", text: `Modification enregistrée, mais publication non lancée : ${error instanceof Error ? error.message : "erreur inconnue"}` });
    }
  };

  // --- ÉTATS POUR LE FORMULAIRE MODAL ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category_id: "",
    image_url: "",
    variants: [{ label: "Standard", price: 0 }] as ItemVariant[],
  });

  useEffect(() => {
    async function fetchData() {
      const [catRes, itemsRes] = await Promise.all([
        supabase.from("categories").select("*").order("display_order"),
        supabase.from("menu_items").select("*").order("display_order"),
      ]);
      if (catRes.data) setCategories(catRes.data);
      if (itemsRes.data) setItems(itemsRes.data);
      setLoading(false);
    }
    fetchData();
  }, [supabase]);

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, is_available: !currentStatus } : item)));
    const { error } = await supabase.from("menu_items").update({ is_available: !currentStatus }).eq("id", id);
    if (error) {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, is_available: currentStatus } : item)));
      setNotice({ type: "error", text: "Impossible de modifier la disponibilité du plat." });
      return;
    }
    await publish();
  };

  const toggleFeatured = async (id: string, currentStatus: boolean) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, is_featured: !currentStatus } : item)));
    const { error } = await supabase.from("menu_items").update({ is_featured: !currentStatus }).eq("id", id);
    if (error) {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, is_featured: currentStatus } : item)));
      setNotice({ type: "error", text: "Impossible de modifier le ruban du plat." });
      return;
    }
    await publish();
  };

  const deleteItem = async (id: string) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce plat définitivement ?")) return;
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) {
      setNotice({ type: "error", text: "Impossible de supprimer le plat." });
      return;
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
    await publish();
  };

  const openNewForm = () => {
    setNotice(null);
    setEditingItem(null);
    setFormData({
      title: "",
      description: "",
      category_id: categories[0]?.id || "",
      image_url: "",
      variants: [{ label: "Standard", price: 0 }],
    });
    setIsModalOpen(true);
  };

  const openEditForm = (item: MenuItem) => {
    setNotice(null);
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description || "",
      category_id: item.category_id,
      image_url: item.image_url || "",
      variants: item.variants && item.variants.length > 0 ? item.variants : [{ label: "Standard", price: 0 }],
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setIsSaving(true);

    const payload = {
      title: formData.title,
      description: formData.description || null,
      category_id: formData.category_id,
      image_url: formData.image_url || null,
      variants: formData.variants,
      ...(editingItem ? {} : { is_available: true, is_featured: false, display_order: 99 }), 
    };

    let saveError = false;
    if (editingItem) {
      const { data, error } = await supabase.from("menu_items").update(payload).eq("id", editingItem.id).select().single();
      if (!error && data) setItems((prev) => prev.map((item) => (item.id === data.id ? data : item)));
      else saveError = true;
    } else {
      const { data, error } = await supabase.from("menu_items").insert([payload]).select().single();
      if (!error && data) setItems((prev) => [...prev, data]);
      else saveError = true;
    }

    setIsSaving(false);
    if (saveError) {
      setNotice({ type: "error", text: "Impossible d’enregistrer le plat. Vérifiez les champs et réessayez." });
      return;
    }
    setIsModalOpen(false);
    await publish();
  };

  const addVariant = () => setFormData((prev) => ({ ...prev, variants: [...prev.variants, { label: "", price: 0 }] }));
  const updateVariant = (index: number, field: "label" | "price", value: string | number) => {
    const newVariants = [...formData.variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setFormData((prev) => ({ ...prev, variants: newVariants }));
  };
  const removeVariant = (index: number) => setFormData((prev) => ({ ...prev, variants: prev.variants.filter((_, i) => i !== index) }));

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0c0a09]">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] px-4 py-4 md:px-8">
      
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Gestion du <span className="text-amber-500">Menu</span>
          </h1>
        </div>
        <button onClick={openNewForm} className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black transition-all hover:bg-amber-400 active:scale-95">
          <Plus className="h-5 w-5" /> NOUVEAU PLAT
        </button>
      </div>

      {notice && (
        <div role="status" className={`mx-auto mt-6 max-w-6xl rounded-xl border p-4 text-sm ${notice.type === "success" ? "border-green-500/30 bg-green-500/10 text-green-300" : "border-red-500/30 bg-red-500/10 text-red-300"}`}>
          {notice.text}
        </div>
      )}

      <div className="mx-auto mt-10 max-w-6xl space-y-12">
        {categories.map((category) => {
          const categoryItems = items.filter((item) => item.category_id === category.id);
          return (
            <div key={category.id} className="space-y-4">
              <h2 className="border-b border-white/10 pb-2 text-xl font-bold uppercase tracking-wider text-stone-200">
                {category.name} <span className="text-stone-500 text-sm">({categoryItems.length})</span>
              </h2>

              <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((item) => (
                  <div key={item.id} className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-all hover:-translate-y-1 hover:shadow-xl ${item.is_available ? "border-white/10 bg-[#171513]" : "border-red-900/30 bg-[#171513]/50 opacity-75 grayscale-[50%]"}`}>
                    
                    <div className="flex items-start gap-4">
                      <div className="relative h-16 w-16 shrink-0">
                        {/* 
                           Application de la logique de secours d'image 
                           + L'attribut onError pour capturer les liens cassés 
                        */}
                        <Image 
                          src={getDishImageUrl(item.image_url)} 
                          alt={item.title} 
                          fill 
                          unoptimized 
                          className="rounded-xl object-cover ring-1 ring-white/10 bg-zinc-900" 
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_DISH_IMAGE;
                            e.currentTarget.srcset = "";
                          }}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-2xl uppercase text-white">{item.title}</h3>
                        <div className="mt-1 font-display font-bold text-amber-500">
                          {item.variants?.[0]?.price} <span className="text-xs text-stone-400">DH</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${item.is_available ? 'text-green-500' : 'text-red-500'}`}>
                        {item.is_available ? 'En ligne' : 'Masqué'}
                      </span>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button onClick={() => toggleFeatured(item.id, item.is_featured)} title="Ruban défilant" className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${item.is_featured ? "bg-amber-500/20 text-amber-500" : "bg-white/5 text-stone-500 hover:text-white"}`}>
                          <Flame className="h-4 w-4" />
                        </button>
                        <button onClick={() => toggleAvailability(item.id, item.is_available)} title="Visibilité" className={`grid h-9 w-9 place-items-center rounded-lg transition-colors ${item.is_available ? "bg-white/5 text-stone-400 hover:text-white" : "bg-red-500/20 text-red-500"}`}>
                          {item.is_available ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                        </button>
                        <button onClick={() => openEditForm(item)} title="Modifier" className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-stone-400 transition-colors hover:bg-white/10 hover:text-white">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button onClick={() => deleteItem(item.id)} title="Supprimer" className="grid h-9 w-9 place-items-center rounded-lg bg-red-500/10 text-red-500 transition-colors hover:bg-red-500/20">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-[#171513] shadow-2xl">
            
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#171513]/90 px-6 py-4 backdrop-blur-md">
              <h2 className="font-display text-xl font-bold text-white">
                {editingItem ? "Modifier le plat" : "Nouveau plat"}
              </h2>
              <button type="button" onClick={() => setIsModalOpen(false)} className="rounded-full bg-white/5 p-2 text-stone-400 hover:bg-white/10 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">
              {notice?.type === "error" && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{notice.text}</p>}
              <div className="space-y-4">
                
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">Nom du plat <span className="text-amber-500">*</span></label>
                    <input required type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none" placeholder="Ex: Pizza Margherita" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">Catégorie <span className="text-amber-500">*</span></label>
                    <select required value={formData.category_id} onChange={(e) => setFormData({ ...formData, category_id: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none">
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">Ingrédients / Description (Optionnel)</label>
                  <textarea rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none" placeholder="Ex: Sauce tomate, mozzarella, basilic..." />
                </div>

                <div>
                  <label className="mb-1 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-400">
                    <span>Lien de l&apos;image Cloudinary</span>
                    <span className="text-stone-500">(Optionnel)</span>
                  </label>
                  <input type="url" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none placeholder:text-stone-600" placeholder="Laissez vide pour l'image par défaut" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#0c0a09] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-400">Tailles & Prix <span className="text-amber-500">*</span></label>
                    <button type="button" onClick={addVariant} className="text-xs font-bold text-amber-500 hover:text-amber-400">+ Ajouter une taille</button>
                  </div>
                  
                  <div className="space-y-3">
                    {formData.variants.map((variant, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <input required type="text" value={variant.label} onChange={(e) => updateVariant(index, "label", e.target.value)} placeholder="Ex: Standard, M, L" className="w-full rounded-lg border border-white/5 bg-[#171513] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none" />
                        <div className="flex items-center gap-2">
                          <input required type="number" min="0" step="0.5" value={variant.price} onChange={(e) => updateVariant(index, "price", parseFloat(e.target.value))} placeholder="Prix" className="w-24 rounded-lg border border-white/5 bg-[#171513] px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none" />
                          <span className="text-xs text-stone-500">DH</span>
                        </div>
                        {formData.variants.length > 1 && (
                          <button type="button" onClick={() => removeVariant(index)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button type="submit" disabled={isSaving} className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-4 font-bold text-black transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-50">
                  {isSaving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                  {isSaving ? "SAUVEGARDE..." : "ENREGISTRER LE PLAT"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
