"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import {
  ArrowUpRight,
  Image as ImageIcon,
  Layers,
  LogOut,
  Package,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabaseClient";
import type { PortfolioItem, ProductSample, SiteBackground } from "@/types/cms";
import { PortfolioAdminTab } from "@/components/admin/PortfolioAdminTab";
import { ProductSamplesAdminTab } from "@/components/admin/ProductSamplesAdminTab";
import { BackgroundsAdminTab } from "@/components/admin/BackgroundsAdminTab";

type AdminTab = "portfolio" | "samples" | "backgrounds";

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>("portfolio");
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [productSamples, setProductSamples] = useState<ProductSample[]>([]);
  const [backgrounds, setBackgrounds] = useState<SiteBackground[]>([]);

  const fetchAllData = useCallback(async () => {
    if (!supabase) return;
    setLoadingData(true);
    setDataError(null);

    try {
      const [portfolioRes, samplesRes, backgroundsRes] = await Promise.all([
        supabase
          .from("portfolio_items")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: true }),
        supabase
          .from("product_samples")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: true }),
        supabase
          .from("site_backgrounds")
          .select("*")
          .order("section_key", { ascending: true }),
      ]);

      if (portfolioRes.error) throw portfolioRes.error;
      if (samplesRes.error) throw samplesRes.error;
      if (backgroundsRes.error) throw backgroundsRes.error;

      setPortfolioItems((portfolioRes.data ?? []) as PortfolioItem[]);
      setProductSamples((samplesRes.data ?? []) as ProductSample[]);
      setBackgrounds((backgroundsRes.data ?? []) as SiteBackground[]);
    } catch (err) {
      setDataError(
        err instanceof Error
          ? err.message
          : "Gagal memuat data dari Supabase. Pastikan tabel CMS sudah dibuat."
      );
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return;
    }

    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session ?? null);
      setCheckingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (session) {
      void fetchAllData();
    }
  }, [session, fetchAllData]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;

    setAuthLoading(true);
    setAuthError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setAuthError(error.message);
    }
    setAuthLoading(false);
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setPortfolioItems([]);
    setProductSamples([]);
    setBackgrounds([]);
  }

  if (!isSupabaseConfigured || !supabase) {
    return (
      <section className="bg-[#FAFAFA]/92 backdrop-blur-md min-h-[75vh] py-20">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <div className="border border-[#E5E5E5] bg-white p-8 space-y-4">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#B45309]">
              Konfigurasi Diperlukan
            </span>
            <h1 className="font-gilroy text-2xl font-semibold text-[#0A0A0A]">
              Supabase belum terhubung.
            </h1>
            <p className="font-jura text-sm text-neutral-600 leading-relaxed">
              Tambahkan <code className="font-mono text-xs bg-[#FAFAFA] px-1.5 py-0.5 border border-[#E5E5E5]">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
              <code className="font-mono text-xs bg-[#FAFAFA] px-1.5 py-0.5 border border-[#E5E5E5]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di file{" "}
              <code className="font-mono text-xs bg-[#FAFAFA] px-1.5 py-0.5 border border-[#E5E5E5]">.env.local</code>, lalu jalankan skema SQL di{" "}
              <code className="font-mono text-xs bg-[#FAFAFA] px-1.5 py-0.5 border border-[#E5E5E5]">supabase/schema.sql</code>.
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="font-gilroy inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#0A0A0A] text-white hover:bg-[#B45309] transition-colors"
              >
                <span>Kembali ke Beranda</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (checkingAuth) {
    return (
      <section className="bg-[#FAFAFA]/92 backdrop-blur-md min-h-[75vh] flex items-center justify-center">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          Memeriksa sesi admin...
        </p>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="bg-[#FAFAFA]/90 backdrop-blur-md min-h-[75vh] py-20 sm:py-28">
        <div className="max-w-md mx-auto px-5 sm:px-8">
          <div className="border border-[#E5E5E5] bg-white p-8 space-y-6 shadow-sm">
            <div className="space-y-2 border-b border-[#E5E5E5] pb-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#B45309]">
                <ShieldCheck className="w-4 h-4" />
                <span>Admin CMS · Ruang Setara</span>
              </div>
              <h1 className="font-gilroy text-2xl font-semibold text-[#0A0A0A]">
                Masuk ke Dashboard
              </h1>
              <p className="font-jura text-sm text-neutral-600">
                Kelola portofolio, contoh produk, dan background workshop.
              </p>
            </div>

            {authError ? (
              <div className="px-3.5 py-2.5 text-xs font-jura border border-red-300 bg-red-50 text-red-800">
                {authError}
              </div>
            ) : null}

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                >
                  Email Admin
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ruangsetara.id"
                  className="w-full px-3.5 py-2.5 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password"
                  className="block font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm font-jura border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="font-gilroy w-full py-3 px-5 text-sm font-medium bg-[#B45309] text-white hover:bg-[#92400E] disabled:opacity-50 transition-colors"
              >
                {authLoading ? "Memverifikasi..." : "Masuk"}
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const tabs: {
    id: AdminTab;
    label: string;
    count: number;
    icon: typeof Layers;
  }[] = [
    {
      id: "portfolio",
      label: "Portofolio",
      count: portfolioItems.length,
      icon: Layers,
    },
    {
      id: "samples",
      label: "Contoh Produk",
      count: productSamples.length,
      icon: Package,
    },
    {
      id: "backgrounds",
      label: "Background",
      count: backgrounds.length,
      icon: ImageIcon,
    },
  ];

  return (
    <section className="bg-[#FAFAFA]/94 backdrop-blur-md min-h-[80vh] py-12 sm:py-16 border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Top Admin Header */}
        <div className="border border-[#E5E5E5] bg-white p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#B45309]">
              CMS Ruang Setara
            </span>
            <h1 className="font-gilroy text-2xl sm:text-3xl font-semibold text-[#0A0A0A]">
              Dashboard Konten &amp; Media
            </h1>
            <p className="font-jura text-xs sm:text-sm text-neutral-600">
              Masuk sebagai{" "}
              <span className="font-mono text-[#0A0A0A]">{session.user.email}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={loadingData}
              onClick={() => void fetchAllData()}
              className="font-gilroy inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#E5E5E5] bg-[#FAFAFA] text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingData ? "animate-spin" : ""}`}
              />
              <span>Muat Ulang</span>
            </button>

            <Link
              href="/proyek"
              className="font-gilroy inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              <span>Lihat Publik</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="font-gilroy inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#0A0A0A] text-white hover:bg-[#B45309] transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {dataError ? (
          <div className="border border-red-300 bg-red-50 px-5 py-4 text-sm font-jura text-red-900">
            {dataError}
          </div>
        ) : null}

        {/* Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#E5E5E5] pb-4"
          role="tablist"
          aria-label="Manajemen konten CMS"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`font-gilroy inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-medium border transition-colors ${
                  isActive
                    ? "bg-[#B45309] border-[#B45309] text-white"
                    : "bg-white border-[#E5E5E5] text-neutral-700 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] px-1.5 py-0.5 ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#FAFAFA] text-neutral-500 border border-[#E5E5E5]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "portfolio" ? (
          <PortfolioAdminTab items={portfolioItems} onRefresh={fetchAllData} />
        ) : null}

        {activeTab === "samples" ? (
          <ProductSamplesAdminTab items={productSamples} onRefresh={fetchAllData} />
        ) : null}

        {activeTab === "backgrounds" ? (
          <BackgroundsAdminTab backgrounds={backgrounds} onRefresh={fetchAllData} />
        ) : null}
      </div>
    </section>
  );
}
