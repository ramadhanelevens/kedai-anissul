"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { formatRupiah } from "@/lib/format";
import { SpiceBadge } from "@/components/storefront/SpiceBadge";

export default function KeranjangPage() {
  const { store, updateCartQty, removeFromCart, clearCart } = useLocalStore();

  const resolvedItems = store.cart
    .map((item) => {
      const varian = store.varian.find(
        (v) => v.varian_id === item.varian_id && v.status === "AKTIF"
      );
      const produk = varian
        ? store.produk.find(
            (p) => p.produk_id === varian.produk_id && p.status === "AKTIF"
          )
        : undefined;
      if (!varian || !produk) return null;

      const fotos = store.foto
        .filter((f) => f.produk_id === produk.produk_id)
        .sort((a, b) => a.urutan - b.urutan);
      const mainFoto = fotos.find((f) => f.is_utama) ?? fotos[0];
      const beratSatuan = produk.berat_gram + varian.berat_tambahan_gram;

      return {
        item,
        varian,
        produk,
        mainFoto,
        beratSatuan,
        subtotal: varian.harga * item.qty,
      };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null);

  const totalQty = resolvedItems.reduce((sum, r) => sum + r.item.qty, 0);
  const totalBerat = resolvedItems.reduce(
    (sum, r) => sum + r.beratSatuan * r.item.qty,
    0
  );
  const subtotalProduk = resolvedItems.reduce((sum, r) => sum + r.subtotal, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E0D8] pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
            Belanja Langsung
          </span>
          <h1
            className="mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Keranjang Belanja ({totalQty})
          </h1>
        </div>

        {resolvedItems.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-semibold text-[#57534E] hover:border-red-200 hover:text-[#B91C1C]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Kosongkan Keranjang
          </button>
        )}
      </div>

      {resolvedItems.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-[#E7E0D8] bg-white p-10 text-center sm:p-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-[#B91C1C]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2
            className="mt-4 text-xl font-bold text-[#1C1917]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Keranjang belanjamu masih kosong
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
            Yuk pilih varian seblak instan favoritmu dari katalog Kedai Anissul
            dan pesan langsung lewat website.
          </p>
          <Link
            href="/katalog"
            className="mt-6 inline-flex items-center gap-2 rounded-full border-b-4 border-[#7F1D1D] bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
          >
            Lihat Katalog Seblak
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Daftar Item */}
          <div className="space-y-4 lg:col-span-8">
            {resolvedItems.map(({ item, varian, produk, mainFoto, beratSatuan, subtotal }) => (
              <div
                key={varian.varian_id}
                className="flex flex-col gap-4 rounded-2xl border border-[#E7E0D8] bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/produk/${produk.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100"
                >
                  {mainFoto ? (
                    <Image
                      src={mainFoto.url_foto}
                      alt={mainFoto.alt_text || produk.nama_produk}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[11px] text-stone-400">
                      Foto
                    </div>
                  )}
                </Link>

                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/produk/${produk.slug}`}
                        className="text-sm font-bold text-[#1C1917] hover:text-[#B91C1C] sm:text-base"
                      >
                        {produk.nama_produk}
                      </Link>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                        <span>Varian: {varian.nama_varian}</span>
                        <SpiceBadge level={varian.level_pedas} />
                        <span>• {beratSatuan}g</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(varian.varian_id)}
                      aria-label={`Hapus ${produk.nama_produk}`}
                      className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-[#B91C1C]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-full border border-[#E7E0D8] bg-[#FAF7F2] p-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQty(varian.varian_id, item.qty - 1)
                        }
                        aria-label="Kurangi jumlah"
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#1C1917] hover:bg-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-bold text-[#1C1917]">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        disabled={item.qty >= varian.stok}
                        onClick={() =>
                          updateCartQty(varian.varian_id, item.qty + 1)
                        }
                        aria-label="Tambah jumlah"
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#1C1917] hover:bg-white disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-stone-400">
                        {formatRupiah(varian.harga)} × {item.qty} (stok:{" "}
                        {varian.stok})
                      </p>
                      <p className="text-base font-bold text-[#B91C1C]">
                        {formatRupiah(subtotal)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Ringkasan Belanja */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#E7E0D8] bg-[#FFFDF9] p-6 ring-1 ring-inset ring-[#F2ECE4]">
              <h2
                className="text-lg font-bold text-[#1C1917]"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Ringkasan Belanja
              </h2>

              <div className="mt-4 space-y-2.5 border-b border-[#E7E0D8] pb-4 text-xs text-[#57534E]">
                <div className="flex justify-between">
                  <span>Total Item</span>
                  <span className="font-semibold text-[#1C1917]">
                    {totalQty} pouch
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Perkiraan Berat</span>
                  <span className="font-semibold text-[#1C1917]">
                    {totalBerat} gram
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-[#1C1917]">
                    Subtotal Produk
                  </span>
                  <span className="font-bold text-[#B91C1C]">
                    {formatRupiah(subtotalProduk)}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-stone-500">
                Ongkos kirim &amp; metode pembayaran dipilih di halaman checkout.
              </p>

              <Link
                href="/checkout"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#92400E] bg-amber-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:border-[#7F1D1D] hover:bg-[#B91C1C]"
              >
                Lanjut ke Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/katalog"
                className="mt-3 block text-center text-xs font-semibold text-[#B91C1C] hover:underline"
              >
                + Tambah Produk Lain
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
