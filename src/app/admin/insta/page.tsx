"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { requestPublication } from "@/lib/admin-publication";
import { 
  Loader2, CheckCircle2, Save, Video, Link as LinkIcon, 
  AlertCircle, Trash2, Plus, ListOrdered 
} from "lucide-react";
import { InstagramReel } from "@/types/supabase";

// Icône Instagram native
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function AdminInstaPage() {
  const supabase = createClient();
  const [reels, setReels] = useState<InstagramReel[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const publish = async () => {
    try {
      await requestPublication();
      showMessage("success", "Modification enregistrée. Publication du site lancée ; elle sera visible dans quelques minutes.");
    } catch (error) {
      showMessage("error", `Modification enregistrée, mais publication non lancée : ${error instanceof Error ? error.message : "erreur inconnue"}`);
    }
  };

  // État pour la nouvelle vidéo à ajouter
  const [newReel, setNewReel] = useState({
    video_url: "",
    instagram_link: "",
    display_order: 1,
  });

  // 1. Charger les données
  useEffect(() => {
    let isActive = true;

    async function loadReels() {
      const { data, error } = await supabase
        .from("instagram_reels")
        .select("*")
        .order("display_order", { ascending: true });

      if (!isActive) return;

      if (error) {
        console.error("Erreur:", error);
      } else if (data) {
        setReels(data);
        const maxOrder = data.length > 0 ? Math.max(...data.map((reel) => reel.display_order)) : 0;
        setNewReel((previous) => ({ ...previous, display_order: maxOrder + 1 }));
      }
      setLoading(false);
    }

    void loadReels();

    return () => {
      isActive = false;
    };
  }, [supabase]);

  // 2. Fonction pour AJOUTER une nouvelle vidéo
  const handleAddReel = async () => {
    if (!newReel.video_url || !newReel.instagram_link) {
      showMessage("error", "Veuillez remplir les liens Cloudinary et Instagram.");
      return;
    }

    setIsAdding(true);
    const { data, error } = await supabase
      .from("instagram_reels")
      .insert([newReel])
      .select();

    if (error) {
      showMessage("error", "Erreur lors de l'ajout.");
    } else if (data) {
      const updatedReels = [...reels, data[0]].sort((a, b) => a.display_order - b.display_order);
      setReels(updatedReels);
      
      setNewReel({ video_url: "", instagram_link: "", display_order: updatedReels.length + 1 });
      await publish();
    }
    setIsAdding(false);
  };

  // 3. Fonction pour SUPPRIMER une vidéo
  const handleDelete = async (id: number) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette vidéo ?")) return;

    const { error } = await supabase.from("instagram_reels").delete().eq("id", id);

    if (error) {
      showMessage("error", "Erreur lors de la suppression.");
    } else {
      setReels(reels.filter(r => r.id !== id));
      await publish();
    }
  };

  // 4. Fonction pour METTRE À JOUR les vidéos existantes
  const handleInputChange = (id: number, field: keyof InstagramReel, value: string | number) => {
    setReels(current =>
      current.map(reel => (reel.id === id ? { ...reel, [field]: value } : reel))
    );
  };

  const handleSaveAll = async () => {
    setSaving(true);
    const { error } = await supabase.from("instagram_reels").upsert(reels);

    if (error) {
      showMessage("error", "Erreur lors de la sauvegarde.");
    } else {
      setReels([...reels].sort((a, b) => a.display_order - b.display_order));
      await publish();
    }
    setSaving(false);
  };

  const showMessage = (type: "success" | "error", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center bg-[#0c0a09]">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl py-4 px-4 sm:px-0 pb-20">
      
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold tracking-tight text-white">
            <InstagramIcon className="h-8 w-8 text-amber-500" />
            Gestion Instagram
          </h1>
          <p className="mt-2 text-stone-400">Ajoutez, modifiez ou supprimez les vidéos de la page d&apos;accueil.</p>
        </div>
        
        {reels.length > 0 && (
          <button
            onClick={handleSaveAll}
            disabled={saving}
            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-bold text-black transition-all hover:bg-amber-400 hover:shadow-lg disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
            Sauvegarder l&apos;ordre et les liens
          </button>
        )}
      </div>

      {message && (
        <div className={`mb-8 flex items-center gap-3 rounded-xl border p-4 ${
          message.type === "success" ? "border-green-500/20 bg-green-500/10 text-green-400" : "border-red-500/20 bg-red-500/10 text-red-400"
        }`}>
          {message.type === "success" ? <CheckCircle2 className="h-5 w-5" /> : <AlertCircle className="h-5 w-5" />}
          <p className="font-medium">{message.text}</p>
        </div>
      )}

      {/* --- FORMULAIRE D'AJOUT --- */}
      <div className="mb-10 rounded-3xl border border-dashed border-amber-500/50 bg-amber-500/5 p-6 sm:p-8">
        <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-amber-500">
          <Plus className="h-6 w-6" /> Ajouter une nouvelle vidéo
        </h2>
        
        <div className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-400">
              <Video className="h-4 w-4 text-amber-500" /> Lien Cloudinary
            </label>
            <input
              type="url"
              value={newReel.video_url}
              onChange={(e) => setNewReel({ ...newReel, video_url: e.target.value })}
              className="w-full rounded-xl border border-amber-500/20 bg-[#0c0a09] px-4 py-3 text-sm text-white outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder:text-stone-600"
              placeholder="https://res.cloudinary.com/..."
            />
          </div>

          <div className="md:col-span-4">
            <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-400">
              <LinkIcon className="h-4 w-4 text-amber-500" /> Lien Instagram
            </label>
            <input
              type="url"
              value={newReel.instagram_link}
              onChange={(e) => setNewReel({ ...newReel, instagram_link: e.target.value })}
              className="w-full rounded-xl border border-amber-500/20 bg-[#0c0a09] px-4 py-3 text-sm text-white outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder:text-stone-600"
              placeholder="https://instagram.com/reel/..."
            />
          </div>

          <div className="md:col-span-3 flex items-end gap-3">
            <div className="flex-1">
              <label className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-400">
                <ListOrdered className="h-4 w-4 text-amber-500" /> Ordre
              </label>
              <input
                type="number"
                value={newReel.display_order}
                onChange={(e) => setNewReel({ ...newReel, display_order: Number(e.target.value) })}
                className="w-full rounded-xl border border-amber-500/20 bg-[#0c0a09] px-4 py-3 text-sm text-white outline-none focus:border-amber-500"
              />
            </div>
            <button
              onClick={handleAddReel}
              disabled={isAdding}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-black transition-colors hover:bg-amber-400 disabled:opacity-50"
            >
              {isAdding ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- GRILLE DES VIDÉOS EXISTANTES --- */}
      <h2 className="mb-6 text-xl font-bold text-white">Vidéos actuelles ({reels.length})</h2>
      
      <div className="grid gap-6 lg:grid-cols-2">
        {reels.map((reel) => (
          <div key={reel.id} className="relative rounded-3xl border border-white/10 bg-[#171513] p-6 transition-all hover:border-white/20">
            
            <button
              onClick={() => handleDelete(reel.id)}
              className="absolute right-4 top-4 rounded-lg bg-red-500/10 p-2 text-red-500 transition-colors hover:bg-red-500 hover:text-white"
              title="Supprimer cette vidéo"
            >
              <Trash2 className="h-5 w-5" />
            </button>

            <div className="flex flex-col gap-5 pt-6">
              <div className="flex gap-4">
                <div className="w-24">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-400">Ordre</label>
                  <input
                    type="number"
                    value={reel.display_order}
                    onChange={(e) => handleInputChange(reel.id, "display_order", Number(e.target.value))}
                    className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-sm text-center text-amber-500 font-bold outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex-1">
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-400">Lien Instagram</label>
                  <input
                    type="url"
                    value={reel.instagram_link}
                    onChange={(e) => handleInputChange(reel.id, "instagram_link", e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-sm text-white outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-400">Lien Cloudinary</label>
                <input
                  type="url"
                  value={reel.video_url}
                  onChange={(e) => handleInputChange(reel.id, "video_url", e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>
        ))}

        {reels.length === 0 && (
          <div className="col-span-2 rounded-3xl border border-white/10 bg-[#171513] p-12 text-center">
            <AlertCircle className="mx-auto mb-4 h-12 w-12 text-stone-500" />
            <h3 className="text-xl font-bold text-white">Aucune vidéo enregistrée</h3>
            <p className="mt-2 text-stone-400">Utilisez le formulaire ci-dessus pour ajouter votre première vidéo.</p>
          </div>
        )}
      </div>

    </div>
  );
}
