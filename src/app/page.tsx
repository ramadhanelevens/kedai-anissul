"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { ProductCard } from "@/components/storefront/ProductCard";

export default function HomePage() {
  const { store } = useLocalStore();

  const activeProduk = store.produk.filter((p) => p.status === "AKTIF");
  const featuredProduk = activeProduk.filter((p) => p.is_unggulan).slice(0, 4);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="border-b border-[#E7E0D8] bg-gradient-to-b from-white to-[#FAF7F2]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-[#B91C1C]">
              <Sparkles className="h-3.5 w-3.5" />
              Etalase Resmi Kedai Anissul
            </span>

            <h1
              className="mt-4 text-3xl font-bold tracking-tight text-[#1C1917] sm:text-5xl leading-[1.15]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Seblak Instan Khas Bandung,{" "}
              <span className="text-[#B91C1C]">Hangat &amp; Menggugah Selera</span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#57534E]">
              Racikan bumbu kencur segar, kerupuk kenyal, dan topping pilihan
              dalam kemasan pouch higienis. Tersedia informasi komposisi, berat
              bersih, masa simpan, dan pemesanan langsung di website.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/katalog"
                className="inline-flex items-center gap-2 rounded-full border-b-4 border-[#7F1D1D] bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B]"
              >
                Belanja Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/keranjang"
                className="inline-flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-5 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-stone-50"
              >
                <ShoppingBag className="h-4 w-4 text-[#B91C1C]" />
                Keranjang Belanja
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#57534E]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Siap Masak 5 Menit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Info Alergen &amp; Komposisi Valid
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                Pesan Langsung di Website
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto aspect-[4/3] max-w-lg overflow-hidden rounded-3xl border border-[#E7E0D8] bg-white p-2 shadow-md">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/products/seblak-original-bandung.jpg"
                  alt="Seblak Instan Kedai Anissul kuah merah pedas menggugah selera"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 backdrop-blur-md shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B91C1C]">
                      Pilihan Terlaris
                    </p>
                    <p className="text-sm font-bold text-[#1C1917]">
                      Seblak Instan Original &amp; Tulang Rangu
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                    4.9 / 5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Strip (Kartika Sari-inspired ticker divider) */}
      <div className="bg-amber-500 py-2.5 text-center text-xs font-semibold tracking-wide text-white shadow-inner">
        Racikan Bumbu Kencur Segar • Kemasan Pouch Higienis • Siap Masak 5 Menit • Tersedia di Shopee &amp; Tokopedia
      </div>

      {/* Pilihan Kategori */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
            Sajian Kami
          </span>
          <h2
            className="mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Jelajahi Kategori Seblak Instan
          </h2>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Pilih kategori sesuai selera gurih kencur, topping daging, hingga seafood komplit.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {store.kategori.map((kat) => {
            const count = activeProduk.filter(
              (p) => p.kategori_id === kat.kategori_id
            ).length;
            return (
              <Link
                key={kat.kategori_id}
                href={`/katalog?kategori=${kat.kategori_id}`}
                className="group rounded-2xl border border-[#E7E0D8] bg-white p-5 transition-all hover:border-[#B91C1C]/40 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-[#B91C1C]">
                    <Flame className="h-4 w-4" />
                  </span>
                  <span className="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-[11px] font-semibold text-stone-600">
                    {count} produk
                  </span>
                </div>
                <h3 className="mt-3 font-semibold text-[#1C1917] group-hover:text-[#B91C1C]">
                  {kat.nama_kategori}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E] line-clamp-2">
                  {kat.deskripsi}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Deep Crimson Featured Section (ATM dari Kartika Sari "Pilihan Legendaris") */}
      <section className="mt-14 bg-[#991B1B] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Pilihan Favorit
            </span>
            <h2
              className="mt-1.5 text-2xl font-bold text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Cita Rasa Pedas Gurih yang Dirindukan
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-red-100">
              Varian unggulan Kedai Anissul dengan kemasan praktis dan informasi
              produk lengkap.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProduk.map((produk) => (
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

          <div className="mt-8 text-center">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] px-7 py-3 text-sm font-bold text-[#991B1B] shadow-sm transition-transform hover:scale-[1.02]"
            >
              Lihat Semua Katalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ulasan & Jaminan Kualitas */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
              Ulasan Marketplace
            </span>
            <h2
              className="mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Kata Pelanggan Kedai Anissul
            </h2>
          </div>
          <Link
            href="/faq"
            className="text-sm font-semibold text-[#B91C1C] hover:underline"
          >
            Cara Penyajian &amp; FAQ →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {store.ulasan.slice(0, 4).map((ulasan) => {
            const prod = store.produk.find(
              (p) => p.produk_id === ulasan.produk_id
            );
            const mp = store.marketplace.find(
              (m) => m.marketplace_id === ulasan.marketplace_id
            );
            return (
              <div
                key={ulasan.ulasan_id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7E0D8] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: ulasan.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-stone-400">
                      {mp?.nama_platform ?? "Marketplace"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                    &ldquo;{ulasan.isi_ulasan}&rdquo;
                  </p>
                </div>

                <div className="mt-4 border-t border-[#F2ECE4] pt-3">
                  <p className="text-xs font-semibold text-[#1C1917]">
                    {ulasan.nama_pengulas}
                  </p>
                  {prod && (
                    <Link
                      href={`/produk/${prod.slug}`}
                      className="text-[11px] text-[#B91C1C] hover:underline"
                    >
                      {prod.nama_produk}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ornamental Split Store Card (ATM dari Kartika Sari Flagship Card) */}
        <div className="mt-12 rounded-3xl border border-[#E7E0D8] bg-white p-2 shadow-sm">
          <div className="grid items-center gap-6 rounded-2xl border border-[#F2ECE4] bg-[#FFFDF9] p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/products/seblak-instan-pouch.jpg"
                  alt="Kemasan pouch seblak instan Kedai Anissul"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                <ShieldCheck className="h-4 w-4" />
                Website Resmi Kedai Anissul
              </div>
              <h3
                className="mt-2 text-2xl font-bold text-[#1C1917]"
                style={{ fontFamily: "var(--font-playfair), serif" }}
              >
                Pesan Mudah Langsung dari Website
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                Setiap kemasan pouch Kedai Anissul dikirim dari Bandung dengan
                segel rapat dan pelindung bubble wrap. Pilih varian favoritmu,
                atur jumlah di keranjang, lalu selesaikan checkout langsung di
                website.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/katalog"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#B91C1C]"
                >
                  Pilih Produk Sekarang
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/keranjang"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-5 py-2.5 text-xs font-bold text-[#1C1917] hover:border-[#B91C1C]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#B91C1C]" />
                  Buka Keranjang
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
