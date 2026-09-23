"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { requestPublication } from "@/lib/admin-publication";
import { Plus, Edit, Trash2, Loader2, X, Save, Layers } from "lucide-react";
import type { Category } from "@/types/supabase";

export default function AdminCategoriesPage() {
  const supabase = createClient();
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
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    display_order: 0,
  });

  // 1. Chargement initial des catégories
  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase
        .from("categories")
        .select("*")
        .order("display_order", { ascending: true });

      if (data) setCategories(data);
      setLoading(false);
    }
    fetchCategories();
  }, [supabase]);

  // 2. Génération automatique du slug à partir du nom (ex: "Burgers & Tacos" -> "burgers-tacos")
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "") // Supprime les accents
      .replace(/[^a-z0-9]+/g, "-")     // Remplace les caractères spéciaux par des tirets
      .replace(/^-+|-+$/g, "");        // Supprime les tirets au début et à la fin

    setFormData((prev) => ({ ...prev, name, slug }));
  };

  // 3. Ouverture du Formulaire (Création)
  const openNewForm = () => {
    setNotice(null);
    setEditingCategory(null);
    setFormData({
      name: "",
      slug: "",
      display_order: categories.length + 1,
    });
    setIsModalOpen(true);
  };

  // 4. Ouverture du Formulaire (Modification)
  const openEditForm = (cat: Category) => {
    setNotice(null);
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      slug: cat.slug,
      display_order: cat.display_order,
    });
    setIsModalOpen(true);
  };

  // 5. Sauvegarde (Insert ou Update)
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setIsSaving(true);

    const payload = {
      name: formData.name,
      slug: formData.slug,
      display_order: Number(formData.display_order),
    };

    let saveError = false;
    if (editingCategory) {
      // Modification
      const { data, error } = await supabase
        .from("categories")
        .update(payload)
        .eq("id", editingCategory.id)
        .select()
        .single();

      if (!error && data) {
        setCategories((prev) =>
          prev.map((c) => (c.id === data.id ? data : c)).sort((a, b) => a.display_order - b.display_order)
        );
      } else saveError = true;
    } else {
      // Création
      const { data, error } = await supabase
        .from("categories")
        .insert([payload])
        .select()
        .single();

      if (!error && data) {
        setCategories((prev) => [...prev, data].sort((a, b) => a.display_order - b.display_order));
      } else saveError = true;
    }

    setIsSaving(false);
    if (saveError) {
      setNotice({ type: "error", text: "Impossible d’enregistrer la catégorie. Vérifiez les champs et réessayez." });
      return;
    }
    setIsModalOpen(false);
    await publish();
  };

  // 6. Suppression d'une catégorie
  const deleteCategory = async (id: string) => {
    if (!window.confirm("Attention : Supprimer cette catégorie peut affecter ou masquer les plats associés. Continuer ?")) {
      return;
    }

    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) {
      setNotice({ type: "error", text: "Impossible de supprimer la catégorie." });
      return;
    }
    setCategories((prev) => prev.filter((c) => c.id !== id));
    await publish();
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0c0a09]">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] px-4 py-4 md:px-8">
      
      {/* En-tête */}
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-white">
            Gestion des <span className="text-amber-500">Catégories</span>
          </h1>
          <p className="mt-1 text-sm text-stone-400">
            Organisez les onglets et l&apos;ordre de votre menu interactif.
          </p>
        </div>
        <button 
          onClick={openNewForm}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-black transition-all hover:bg-amber-400 active:scale-95"
        >
          <Plus className="h-5 w-5" /> NOUVELLE CATÉGORIE
        </button>
      </div>

      {notice && (
        <div role="status" className={`mx-auto mt-6 max-w-4xl rounded-xl border p-4 text-sm ${notice.type === "success" ? "border-green-500/30 bg-green-500/10 text-green-300" : "border-red-500/30 bg-red-500/10 text-red-300"}`}>
          {notice.text}
        </div>
      )}

      {/* Liste des Catégories (Tableau / Liste épurée) */}
      <div className="mx-auto mt-10 max-w-4xl space-y-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-center justify-between rounded-2xl border border-white/5 bg-[#171513] p-5 transition-all hover:border-amber-500/30"
          >
            <div className="flex items-center gap-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500/10 text-amber-500 font-bold">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-[18px] uppercase text-white">{cat.name}</h3>
                <div className="flex items-center gap-3 text-xs text-stone-400 mt-0.5">
                  <span>Slug : <code className="text-amber-500 font-mono">/{cat.slug}</code></span>
                  <span>•</span>
                  <span>Ordre : <strong className="text-white">{cat.display_order}</strong></span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => openEditForm(cat)} 
                title="Modifier" 
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-stone-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button 
                onClick={() => deleteCategory(cat.id)} 
                title="Supprimer" 
                className="grid h-9 w-9 place-items-center rounded-lg bg-red-500/10 text-red-500 transition-colors hover:bg-red-500/20"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}

        {categories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-stone-500">
            Aucune catégorie enregistrée.
          </div>
        )}
      </div>

      {/* ========================================= */}
      {/* MODAL POP-UP (AJOUT / MODIFICATION)      */}
      {/* ========================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-white/10 bg-[#171513] shadow-2xl overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h2 className="font-display text-xl font-bold text-white">
                {editingCategory ? "Modifier la catégorie" : "Nouvelle catégorie"}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="rounded-full bg-white/5 p-2 text-stone-400 hover:bg-white/10 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              {notice?.type === "error" && <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{notice.text}</p>}
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">
                  Nom de la catégorie <span className="text-amber-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={handleNameChange}
                  placeholder="Ex: Burgers, Boissons..."
                  className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">
                  Slug (URL technique) <span className="text-amber-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  placeholder="ex: burgers"
                  className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 font-mono text-sm text-amber-500 focus:border-amber-500 focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-stone-500">Généré automatiquement, utilisé pour filtrer les plats.</p>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-400">
                  Ordre d&apos;affichage
                </label>
                <input
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                  className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white focus:border-amber-500 focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-stone-500">Plus le chiffre est petit, plus la catégorie apparaît en premier.</p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-4 font-bold text-black transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                >
                  {isSaving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
                  {isSaving ? "SAUVEGARDE..." : "ENREGISTRER"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
