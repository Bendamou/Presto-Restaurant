"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { LoginForm } from "@/components/admin/login-form";
import { LogOut, Loader2, LayoutDashboard, UtensilsCrossed, Layers } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Session } from "@supabase/supabase-js";

// 1. OPTIMISATION : Les icônes statiques restent en dehors du re-rendu
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

// 2. OPTIMISATION : Les liens du menu sont constants.
const NAV_LINKS = [
  { name: "Tableau de bord", href: "/admin", icon: LayoutDashboard },
  { name: "Instagram", href: "/admin/insta", icon: InstagramIcon },
  { name: "Menu", href: "/admin/menu", icon: UtensilsCrossed },
  { name: "Catégories", href: "/admin/categories", icon: Layers },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0c0a09]">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
      </div>
    );
  }

  // 3. OPTIMISATION : Retour anticipé (Early return)
  if (!session) return <LoginForm />;

  return (
    <div className="min-h-screen bg-[#0c0a09] text-stone-200 flex flex-col md:flex-row">
      
      <aside className="z-10 flex w-full flex-col justify-between border-b border-white/5 bg-[#0c0a09] p-4 shadow-xl md:w-64 md:border-b-0 md:border-r md:p-6">
        <div>
          <div className="mb-10 flex items-center gap-3 px-2">
            
            {/* LOGO À LA PLACE DU CARRÉ AVEC LA LETTRE P */}
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-amber-500/40 bg-[#171513] shadow-[0_0_15px_-3px_rgba(245,158,11,0.4)]">
              <Image
                src="/logo.webp"
                alt="Logo Presto"
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            <span className="font-display text-xl font-bold tracking-wider text-white">PRESTO</span>
          </div>

          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map(({ name, href, icon: Icon }) => {
              const isActive = pathname === href;
              return (
                <Link
                  key={name}
                  href={href}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                    isActive 
                      ? "border border-amber-500/20 bg-amber-500/10 text-amber-500" 
                      : "text-stone-400 hover:bg-white/5 hover:text-stone-100"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {name}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          onClick={() => supabase.auth.signOut()}
          className="mt-8 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-stone-400 transition-colors hover:bg-red-500/10 hover:text-red-500"
        >
          <LogOut className="h-5 w-5" />
          Déconnexion
        </button>
      </aside>

      <main className="flex-1 overflow-y-auto p-0 sm:p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}
