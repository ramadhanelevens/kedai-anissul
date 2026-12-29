"use client";

import { AlertTriangle, Award, RotateCcw, ShoppingBag, TrendingUp } from "lucide-react";
import { LocalStoreState } from "@/types";
import { formatRupiah } from "@/lib/format";

interface ReportSummaryProps {
  store: LocalStoreState;
  onResetSeed: () => void;
}

export function ReportSummary({ store, onResetSeed }: ReportSummaryProps) {
  const validOrders = store.pesanan.filter((p) => p.status_pesanan !== "BATAL");
  const omzetKotor = validOrders.reduce((sum, p) => sum + p.total_produk, 0);
  const lowStockVarians = store.varian.filter(
    (v) => v.status === "AKTIF" && v.stok <= 15
  );

  // Hitung produk/varian terlaris dari DETAIL_PESANAN
  const salesByVarian = new Map<
    number,
    { nama: string; qty: number; omzet: number }
  >();
  for (const d of store.detailPesanan) {
    const order = store.pesanan.find((p) => p.pesanan_id === d.pesanan_id);
    if (order?.status_pesanan === "BATAL") continue;
    const prev = salesByVarian.get(d.varian_id);
    if (prev) {
      prev.qty += d.jumlah;
      prev.omzet += d.subtotal;
    } else {
      salesByVarian.set(d.varian_id, {
        nama: d.nama_produk_snapshot,
        qty: d.jumlah,
        omzet: d.subtotal,
      });
    }
  }
  const topSelling = Array.from(salesByVarian.entries())
    .sort((a, b) => b[1].qty - a[1].qty)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Omzet Kotor Produk
            </span>
            <TrendingUp className="h-4 w-4 text-[#B91C1C]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1C1917]">
            {formatRupiah(omzetKotor)}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Dari {validOrders.length} pesanan non-batal
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Total Pesanan
            </span>
            <ShoppingBag className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#1C1917]">
            {store.pesanan.length}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {store.pesanan.filter((p) => p.status_pesanan === "BARU").length}{" "}
            menunggu diproses
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Produk Terlaris
            </span>
            <Award className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="mt-2 text-base font-bold text-[#1C1917] line-clamp-1">
            {topSelling[0]?.[1].nama ?? "Belum ada data"}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Terjual {topSelling[0]?.[1].qty ?? 0} pouch
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold uppercase tracking-wider">
              Stok Menipis (&le; 15)
            </span>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#B91C1C]">
            {lowStockVarians.length} varian
          </p>
          <p className="mt-1 text-xs text-stone-500">
            {store.varian.filter((v) => v.stok === 0).length} varian stok habis
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Produk Terlaris */}
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <h3 className="text-sm font-bold text-[#1C1917]">
            Rekap Varian Terlaris
          </h3>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#F2ECE4] text-stone-500">
                  <th className="py-2 font-semibold">Varian Produk</th>
                  <th className="py-2 text-right font-semibold">Terjual</th>
                  <th className="py-2 text-right font-semibold">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {topSelling.map(([vid, item]) => (
                  <tr key={vid} className="border-b border-[#FAF7F2]">
                    <td className="py-2.5 font-medium text-[#1C1917]">
                      {item.nama}
                    </td>
                    <td className="py-2.5 text-right">{item.qty}</td>
                    <td className="py-2.5 text-right font-semibold">
                      {formatRupiah(item.omzet)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Varian Stok Menipis */}
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <h3 className="text-sm font-bold text-[#1C1917]">
            Perlu Restok Segera
          </h3>
          <div className="mt-3 space-y-2.5">
            {lowStockVarians.map((v) => {
              const p = store.produk.find((pr) => pr.produk_id === v.produk_id);
              return (
                <div
                  key={v.varian_id}
                  className="flex items-center justify-between rounded-xl border border-[#F2ECE4] bg-[#FAF7F2] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-semibold text-[#1C1917]">
                      {p?.nama_produk} — {v.nama_varian}
                    </p>
                    <p className="text-[11px] text-stone-500">SKU: {v.sku}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      v.stok === 0
                        ? "bg-red-100 text-red-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    Stok: {v.stok}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reset Seed Data */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-5">
        <div>
          <p className="text-sm font-semibold text-[#1C1917]">
            Reset Data Simulasi Lokal
          </p>
          <p className="text-xs text-[#57534E]">
            Kembalikan seluruh data `localStorage` ke seed awal sesuai spesifikasi
            ERD.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (
              window.confirm(
                "Reset seluruh data produk, stok, dan pesanan lokal ke kondisi awal?"
              )
            ) {
              onResetSeed();
            }
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-[#B91C1C] hover:bg-red-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset ke Seed Awal
        </button>
      </div>
    </div>
  );
}
