"use client";

import { useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { Lock, Loader2 } from "lucide-react";

export function LoginForm() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError("Identifiants incorrects.");
    
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0c0a09] p-4 relative overflow-hidden">
      
      {/* Effets de lumière en arrière-plan */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-amber-700/10 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#171513] p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 flex flex-col items-center text-center">
          
          {/* LOGO À LA PLACE DE L'ICÔNE */}
          <div className="relative mb-6 h-20 w-20 overflow-hidden rounded-full border-2 border-amber-500/40 shadow-lg shadow-amber-500/20 bg-[#0c0a09]">
            <Image
              src="/logo.webp"
              alt="Presto Logo"
              fill
              unoptimized
              className="object-cover"
            />
          </div>

          <h1 className="font-display text-2xl font-bold tracking-wide text-white">
            Presto <span className="text-amber-500">Admin</span>
          </h1>
          <p className="mt-2 text-sm text-stone-400">
            Accès sécurisé à la gestion du restaurant
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-400">Adresse Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder:text-stone-600"
              placeholder="admin@prestoberkane.ma"
            />
          </div>
          
          <div>
            <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-stone-400">Mot de passe</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0c0a09] px-4 py-3 text-white outline-none transition-all focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder:text-stone-600"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3.5 font-bold text-black transition-all hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/20 disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
              <>
                <Lock className="h-4 w-4" /> Se connecter
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
