"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Flame, Search, SlidersHorizontal } from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { ProductCard } from "@/components/storefront/ProductCard";
import { VarianProduk } from "@/types";

const SPICE_OPTIONS: Array<"Semua" | VarianProduk["level_pedas"]> = [
  "Semua",
  "Original",
  "Sedang",
  "Pedas",
  "Extra Pedas",
];

function KatalogContent() {
  const { store } = useLocalStore();
  const searchParams = useSearchParams();
  const initialKat = Number(searchParams.get("kategori") || "0");
  const initialQuery = searchParams.get("q") || "";

  const [selectedKategori, setSelectedKategori] = useState<number>(
    Number.isFinite(initialKat) ? initialKat : 0
  );
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [spiceFilter, setSpiceFilter] =
    useState<(typeof SPICE_OPTIONS)[number]>("Semua");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const activeKategoriName =
    selectedKategori === 0
      ? "Semua Produk"
      : store.kategori.find((k) => k.kategori_id === selectedKategori)
          ?.nama_kategori ?? "Semua Produk";

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.produk.filter((produk) => {
      if (produk.status !== "AKTIF") return false;
      if (selectedKategori > 0 && produk.kategori_id !== selectedKategori) {
        return false;
      }
      const productVarians = store.varian.filter(
        (v) => v.produk_id === produk.produk_id && v.status === "AKTIF"
      );

      if (onlyAvailable) {
        const totalStok = productVarians.reduce((s, v) => s + v.stok, 0);
        if (totalStok <= 0) return false;
      }

      if (spiceFilter !== "Semua") {
        const hasSpice = productVarians.some(
          (v) => v.level_pedas === spiceFilter
        );
        if (!hasSpice) return false;
      }

      if (q) {
        const matchProduct =
          produk.nama_produk.toLowerCase().includes(q) ||
          produk.deskripsi.toLowerCase().includes(q);
        const matchVarian = productVarians.some((v) =>
          v.nama_varian.toLowerCase().includes(q)
        );
        if (!matchProduct && !matchVarian) return false;
      }

      return true;
    });
  }, [
    onlyAvailable,
    searchQuery,
    selectedKategori,
    spiceFilter,
    store.produk,
    store.varian,
  ]);

  return (
    <div>
      {/* Maroon Top Banner (ATM dari Kartika Sari /id/products/) */}
      <section className="bg-[#991B1B] py-10 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
            Etalase Resmi Kedai Anissul
          </span>
          <h1
            className="mt-1.5 text-3xl font-bold sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Racikan Kencur Segar, Spesial Untuk Kamu
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-xs text-red-100 sm:text-sm">
            Pilih varian seblak instan favoritmu, masukkan ke keranjang, dan
            checkout langsung di website.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Mobile Category Pills */}
        <div className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden">
          <button
            type="button"
            onClick={() => setSelectedKategori(0)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              selectedKategori === 0
                ? "bg-[#B91C1C] text-white"
                : "border border-[#E7E0D8] bg-white text-[#57534E]"
            }`}
          >
            Semua Produk
          </button>
          {store.kategori.map((kat) => (
            <button
              key={kat.kategori_id}
              type="button"
              onClick={() => setSelectedKategori(kat.kategori_id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                selectedKategori === kat.kategori_id
                  ? "bg-[#B91C1C] text-white"
                  : "border border-[#E7E0D8] bg-white text-[#57534E]"
              }`}
            >
              {kat.nama_kategori}
            </button>
          ))}
        </div>

        {/* Desktop 2-Column Layout: Left Sidebar Filter + Right Product Grid */}
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left Sidebar (Desktop) */}
          <aside className="hidden w-64 shrink-0 space-y-6 lg:block">
            <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-[#B91C1C]">
                <Flame className="h-3.5 w-3.5" />
                Kategori
              </div>

              <ul className="mt-4 space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedKategori(0)}
                    className={`flex w-full items-center justify-between rounded-full px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                      selectedKategori === 0
                        ? "border border-amber-400 bg-[#FFF8EC] text-[#B91C1C]"
                        : "text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#1C1917]"
                    }`}
                  >
                    <span>Semua Produk</span>
                    <span className="text-[11px] text-stone-400">
                      {store.produk.filter((p) => p.status === "AKTIF").length}
                    </span>
                  </button>
                </li>
                {store.kategori.map((kat) => {
                  const count = store.produk.filter(
                    (p) =>
                      p.status === "AKTIF" && p.kategori_id === kat.kategori_id
                  ).length;
                  const active = selectedKategori === kat.kategori_id;
                  return (
                    <li key={kat.kategori_id}>
                      <button
                        type="button"
                        onClick={() => setSelectedKategori(kat.kategori_id)}
                        className={`flex w-full items-center justify-between rounded-full px-3.5 py-2 text-left text-xs font-semibold transition-colors ${
                          active
                            ? "border border-amber-400 bg-[#FFF8EC] text-[#B91C1C]"
                            : "text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#1C1917]"
                        }`}
                      >
                        <span>{kat.nama_kategori}</span>
                        <span className="text-[11px] text-stone-400">
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1C1917]">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#B91C1C]" />
                Filter Tambahan
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-stone-500">
                  Level Kepedasan
                </label>
                <select
                  value={spiceFilter}
                  onChange={(e) =>
                    setSpiceFilter(
                      e.target.value as (typeof SPICE_OPTIONS)[number]
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
                >
                  {SPICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#1C1917]">
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="h-4 w-4 rounded border-stone-300 accent-[#B91C1C]"
                />
                Hanya stok tersedia
              </label>
            </div>
          </aside>

          {/* Right Main Area */}
          <div className="flex-1">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E0D8] pb-4">
              <h2
                className="text-xl font-bold text-[#1C1917] sm:text-2xl"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                {activeKategoriName}
              </h2>

              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari seblak..."
                    className="w-full rounded-full border border-[#E7E0D8] bg-white py-2 pl-9 pr-4 text-xs text-[#1C1917] placeholder:text-stone-400 focus:border-[#B91C1C] focus:outline-none"
                  />
                </div>
                <select
                  value={spiceFilter}
                  onChange={(e) =>
                    setSpiceFilter(
                      e.target.value as (typeof SPICE_OPTIONS)[number]
                    )
                  }
                  aria-label="Filter level pedas mobile"
                  className="rounded-full border border-[#E7E0D8] bg-white px-3 py-2 text-xs text-[#1C1917] lg:hidden"
                >
                  {SPICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-dashed border-[#E7E0D8] bg-white p-10 text-center">
                <p className="text-base font-semibold text-[#1C1917]">
                  Produk tidak ditemukan
                </p>
                <p className="mt-1 text-sm text-[#57534E]">
                  Coba ubah kata kunci pencarian atau reset filter kategori.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedKategori(0);
                    setSearchQuery("");
                    setSpiceFilter("Semua");
                    setOnlyAvailable(false);
                  }}
                  className="mt-4 rounded-full bg-[#B91C1C] px-5 py-2 text-xs font-semibold text-white"
                >
                  Reset Filter
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((produk) => (
                  <ProductCard
                    key={produk.produk_id}
                    produk={produk}
                    kategori={store.kategori.find(
                      (k) => k.kategori_id === produk.kategori_id
                    )}
                    varians={store.varian.filter(
                      (v) => v.produk_id === produk.produk_id
                    )}
                    fotos={store.foto.filter(
                      (f) => f.produk_id === produk.produk_id
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function KatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#57534E]">
          Memuat katalog seblak instan...
        </div>
      }
    >
      <KatalogContent />
    </Suspense>
  );
}
