"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  Clock,
  Minus,
  Package,
  Plus,
  Scale,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";
import { formatDateId, formatRupiah } from "@/lib/format";
import { SpiceBadge } from "@/components/storefront/SpiceBadge";
import { ProductCard } from "@/components/storefront/ProductCard";

function ProductDetailContent() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const slug = params?.slug ?? "";
  const { store, addToCart } = useLocalStore();
  const { customer } = useCustomerAuth();

  const produk = store.produk.find(
    (p) => p.slug === slug && p.status === "AKTIF"
  );

  const fotos = useMemo(() => {
    if (!produk) return [];
    return store.foto
      .filter((f) => f.produk_id === produk.produk_id)
      .sort((a, b) => a.urutan - b.urutan);
  }, [produk, store.foto]);

  const varians = useMemo(() => {
    if (!produk) return [];
    return store.varian.filter(
      (v) => v.produk_id === produk.produk_id && v.status === "AKTIF"
    );
  }, [produk, store.varian]);

  const [selectedFotoIdx, setSelectedFotoIdx] = useState(0);
  const [selectedVarianId, setSelectedVarianId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [cartNotice, setCartNotice] = useState<string | null>(null);
  const [cartError, setCartError] = useState<string | null>(null);

  if (!produk) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[#1C1917]">
          Produk tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Produk mungkin sudah dinonaktifkan atau tautan tidak valid.
        </p>
        <Link
          href="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const kategori = store.kategori.find(
    (k) => k.kategori_id === produk.kategori_id
  );
  const activeVarian =
    varians.find((v) => v.varian_id === selectedVarianId) ?? varians[0];
  const activeFoto = fotos[selectedFotoIdx] ?? fotos[0];

  const handleSelectVarian = (varianId: number) => {
    setSelectedVarianId(varianId);
    setQty(1);
    setCartNotice(null);
    setCartError(null);
  };

  const handleAddToCart = () => {
    if (!activeVarian) return;
    setCartError(null);
    setCartNotice(null);
    const res = addToCart(activeVarian.varian_id, qty);
    if (!res.ok) {
      setCartError(res.error ?? "Gagal menambahkan ke keranjang.");
      return;
    }
    setCartNotice(
      `${produk.nama_produk} (${activeVarian.nama_varian}) × ${qty} masuk ke keranjang!`
    );
  };

  const handleBuyNow = () => {
    if (!activeVarian) return;
    setCartError(null);
    const res = addToCart(activeVarian.varian_id, qty);
    if (!res.ok) {
      setCartError(res.error ?? "Gagal memproses pembelian.");
      return;
    }
    router.push("/checkout");
  };

  const productReviews = store.ulasan.filter(
    (u) => u.produk_id === produk.produk_id
  );

  const relatedProducts = store.produk
    .filter((p) => p.status === "AKTIF" && p.produk_id !== produk.produk_id)
    .slice(0, 4);

  const totalBerat =
    produk.berat_gram + (activeVarian?.berat_tambahan_gram ?? 0);

  return (
    <div>
      {/* 50/50 Split Detail Section (ATM dari Kartika Sari /id/products/[id]/details) */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Square Photo Gallery with Overlaid Thumbnails */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#E7E0D8] bg-white shadow-sm">
              <Link
                href="/katalog"
                className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] shadow-sm backdrop-blur-sm hover:bg-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali
              </Link>

              {activeFoto ? (
                <Image
                  src={activeFoto.url_foto}
                  alt={activeFoto.alt_text || produk.nama_produk}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-stone-400">
                  Foto belum tersedia
                </div>
              )}

              {fotos.length > 1 && (
                <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-2xl bg-white/85 p-1.5 backdrop-blur-sm shadow-sm">
                  {fotos.map((f, idx) => (
                    <button
                      key={f.foto_id}
                      type="button"
                      onClick={() => setSelectedFotoIdx(idx)}
                      className={`relative h-14 w-14 overflow-hidden rounded-xl border-2 transition-all ${
                        idx === selectedFotoIdx
                          ? "border-[#B91C1C]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={f.url_foto}
                        alt={f.alt_text}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Ornamental Cream Frame Info Panel */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#E7E0D8] bg-[#FFFDF9] p-6 ring-1 ring-inset ring-[#F2ECE4] sm:p-8">
              <div className="text-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                  {kategori?.nama_kategori ?? "Seblak Instan"}
                </span>
                <h1
                  className="mt-1 text-2xl font-bold text-[#B91C1C] sm:text-3xl"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {produk.nama_produk}
                </h1>

                {activeVarian && (
                  <p className="mt-2 text-2xl font-bold text-amber-600">
                    {formatRupiah(activeVarian.harga)}
                  </p>
                )}
              </div>

              {/* Pemilih Varian */}
              {activeVarian && (
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1917]">
                      Pilih Varian Rasa
                    </span>
                    <div className="flex items-center gap-2">
                      <SpiceBadge level={activeVarian.level_pedas} />
                      <span
                        className={`font-semibold ${
                          activeVarian.stok > 0
                            ? "text-emerald-700"
                            : "text-red-700"
                        }`}
                      >
                        {activeVarian.stok > 0
                          ? `Stok: ${activeVarian.stok}`
                          : "Stok Habis"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {varians.map((v) => {
                      const isSelected = v.varian_id === activeVarian.varian_id;
                      return (
                        <button
                          key={v.varian_id}
                          type="button"
                          onClick={() => handleSelectVarian(v.varian_id)}
                          className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                            isSelected
                              ? "border-[#B91C1C] bg-red-50/70 text-[#1C1917] ring-1 ring-[#B91C1C]"
                              : "border-[#E7E0D8] bg-white text-[#57534E] hover:border-stone-300"
                          }`}
                        >
                          <div>
                            <p className="font-semibold text-[#1C1917]">
                              {v.nama_varian}
                            </p>
                            <p className="text-[10px] text-stone-400">
                              SKU: {v.sku}
                            </p>
                          </div>
                          <span className="font-bold text-[#B91C1C]">
                            {formatRupiah(v.harga)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Primary Direct Purchase CTA (Keranjang & Beli Langsung di Website) */}
              {activeVarian && (
                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between rounded-2xl border border-[#E7E0D8] bg-white px-4 py-2.5">
                    <span className="text-xs font-semibold text-[#1C1917]">
                      Jumlah Beli
                    </span>
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        disabled={qty <= 1 || activeVarian.stok <= 0}
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="Kurangi jumlah"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E7E0D8] bg-[#FAF7F2] text-[#1C1917] hover:bg-stone-100 disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-[#1C1917]">
                        {activeVarian.stok > 0 ? qty : 0}
                      </span>
                      <button
                        type="button"
                        disabled={qty >= activeVarian.stok || activeVarian.stok <= 0}
                        onClick={() =>
                          setQty((q) => Math.min(activeVarian.stok, q + 1))
                        }
                        aria-label="Tambah jumlah"
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E7E0D8] bg-[#FAF7F2] text-[#1C1917] hover:bg-stone-100 disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      disabled={activeVarian.stok <= 0}
                      onClick={handleAddToCart}
                      className="flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#92400E] bg-amber-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:border-[#7F1D1D] hover:bg-[#B91C1C] disabled:cursor-not-allowed disabled:border-stone-400 disabled:bg-stone-300"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {activeVarian.stok > 0
                        ? "Tambah ke Keranjang"
                        : "Stok Habis"}
                    </button>

                    <button
                      type="button"
                      disabled={activeVarian.stok <= 0}
                      onClick={handleBuyNow}
                      className="flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#7F1D1D] bg-[#B91C1C] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#991B1B] disabled:cursor-not-allowed disabled:border-stone-400 disabled:bg-stone-300"
                    >
                      <Zap className="h-4 w-4" />
                      Beli Langsung
                    </button>
                  </div>

                  {cartError && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                      {cartError}
                    </p>
                  )}

                  {cartNotice && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-900">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                        {cartNotice}
                      </span>
                      <Link
                        href="/keranjang"
                        className="font-bold text-[#B91C1C] hover:underline"
                      >
                        Lihat Keranjang →
                      </Link>
                    </div>
                  )}
                </div>
              )}

              <hr className="my-5 border-[#E7E0D8]" />

              {/* Inline Description & Packaging Specs (No hidden tabs, Kartika Sari style) */}
              <div className="space-y-4 text-xs leading-relaxed text-[#57534E] sm:text-sm">
                <p>{produk.deskripsi}</p>

                <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917]">
                  <span className="inline-flex items-center gap-1">
                    <Scale className="h-3.5 w-3.5 text-[#B91C1C]" />
                    Berat Bersih: {totalBerat}g
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#B91C1C]" />
                    {produk.informasi_simpan}
                  </span>
                </div>

                <div>
                  <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                    <Package className="h-3.5 w-3.5 text-[#B91C1C]" />
                    Isi Kemasan &amp; Komposisi
                  </h2>
                  <p className="mt-1 text-xs">{produk.isi_paket}</p>
                  <p className="mt-1 text-xs text-stone-500">
                    <strong>Komposisi:</strong> {produk.komposisi}
                  </p>
                </div>

                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-amber-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <p className="text-xs">
                    <strong>Peringatan Alergen:</strong>{" "}
                    {produk.peringatan_alergen}
                  </p>
                </div>

                <div>
                  <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                    <ChefHat className="h-3.5 w-3.5 text-[#B91C1C]" />
                    Petunjuk Penyajian
                  </h2>
                  <p className="mt-1 whitespace-pre-line text-xs">
                    {produk.petunjuk_saji}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ulasan Produk */}
        <section className="mt-12 border-t border-[#E7E0D8] pt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              className="text-xl font-bold text-[#1C1917] sm:text-2xl"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Ulasan Pembeli di Marketplace ({productReviews.length})
            </h2>
            {customer ? (
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 border border-emerald-200">
                Masuk sebagai {customer.nama_tampilan}
              </span>
            ) : (
              <Link
                href="/login"
                className="text-xs font-semibold text-[#B91C1C] hover:underline"
              >
                Masuk sebagai Pelanggan Demo →
              </Link>
            )}
          </div>
          {productReviews.length === 0 ? (
            <p className="mt-3 text-sm text-[#57534E]">
              Belum ada ulasan yang ditautkan untuk produk ini.
            </p>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {productReviews.map((u) => {
                const mp = store.marketplace.find(
                  (m) => m.marketplace_id === u.marketplace_id
                );
                return (
                  <div
                    key={u.ulasan_id}
                    className="rounded-2xl border border-[#E7E0D8] bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: u.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="text-xs text-stone-400">
                        {mp?.nama_platform} • {formatDateId(u.tanggal_ulasan)}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-[#57534E]">
                      &ldquo;{u.isi_ulasan}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#1C1917]">
                        {u.nama_pengulas}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-700">
                        Pembeli Terverifikasi
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Rekomendasi Lainnya Crimson Section (ATM dari Kartika Sari) */}
      {relatedProducts.length > 0 && (
        <section className="mt-8 bg-[#991B1B] py-12 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2
              className="text-center text-2xl font-bold text-white sm:text-3xl"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Rekomendasi Lainnya
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.produk_id}
                  produk={rel}
                  kategori={store.kategori.find(
                    (k) => k.kategori_id === rel.kategori_id
                  )}
                  varians={store.varian.filter(
                    (v) => v.produk_id === rel.produk_id
                  )}
                  fotos={store.foto.filter(
                    (f) => f.produk_id === rel.produk_id
                  )}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-12 text-sm text-[#57534E]">
          Memuat detail produk...
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}
