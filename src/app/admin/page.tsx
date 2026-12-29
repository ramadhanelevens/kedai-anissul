"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Boxes,
  ClipboardList,
  Link2,
  LogOut,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { useLocalStore } from "@/hooks/useLocalStore";
import { ReportSummary } from "@/components/admin/ReportSummary";
import { ProductManager } from "@/components/admin/ProductManager";
import { StockManager } from "@/components/admin/StockManager";
import { OrderManager } from "@/components/admin/OrderManager";
import { MarketplaceReviewManager } from "@/components/admin/MarketplaceReviewManager";

type AdminTab = "laporan" | "produk" | "stok" | "pesanan" | "marketplace";

const TABS: Array<{ id: AdminTab; label: string; icon: typeof BarChart3 }> = [
  { id: "laporan", label: "Ringkasan & Laporan", icon: BarChart3 },
  { id: "produk", label: "Produk & Varian", icon: Package },
  { id: "stok", label: "Stok & Riwayat", icon: Boxes },
  { id: "pesanan", label: "Pesanan Toko", icon: ClipboardList },
  { id: "marketplace", label: "Marketplace & Ulasan", icon: Link2 },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { session, isReady, logout } = useAdminAuth();
  const {
    store,
    resetToSeed,
    saveProduk,
    saveVarian,
    adjustStock,
    addOrder,
    updateOrderStatus,
    upsertMarketplaceLink,
    addReview,
  } = useLocalStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("laporan");

  useEffect(() => {
    if (isReady && !session) {
      router.replace("/admin/login");
    }
  }, [isReady, router, session]);

  if (!isReady || !session) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-[#57534E]">
        Memeriksa sesi autentikasi admin...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header Admin */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1
              className="text-xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Panel Operasional Kedai Anissul
            </h1>
            <p className="text-xs text-[#57534E]">
              Login sebagai <strong>{session.nama}</strong> ({session.role})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            logout();
            router.replace("/admin/login");
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2 text-xs font-semibold text-[#1C1917] hover:bg-stone-100"
        >
          <LogOut className="h-3.5 w-3.5 text-[#B91C1C]" />
          Keluar
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="mt-5 flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#B91C1C] text-white shadow-sm"
                  : "border border-[#E7E0D8] bg-white text-[#57534E] hover:text-[#1C1917]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="mt-6">
        {activeTab === "laporan" && (
          <ReportSummary store={store} onResetSeed={resetToSeed} />
        )}
        {activeTab === "produk" && (
          <ProductManager
            store={store}
            onSaveProduk={saveProduk}
            onSaveVarian={saveVarian}
          />
        )}
        {activeTab === "stok" && (
          <StockManager
            store={store}
            adminId={session.admin_id}
            onAdjustStock={adjustStock}
          />
        )}
        {activeTab === "pesanan" && (
          <OrderManager
            store={store}
            adminId={session.admin_id}
            onAddOrder={addOrder}
            onUpdateOrderStatus={updateOrderStatus}
          />
        )}
        {activeTab === "marketplace" && (
          <MarketplaceReviewManager
            store={store}
            onUpsertLink={upsertMarketplaceLink}
            onAddReview={addReview}
          />
        )}
      </div>
    </div>
  );
}
