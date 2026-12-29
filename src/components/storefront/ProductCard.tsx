import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FotoProduk, Kategori, Produk, VarianProduk } from "@/types";
import { formatRupiah } from "@/lib/format";
import { SpiceBadge } from "./SpiceBadge";

interface ProductCardProps {
  produk: Produk;
  kategori?: Kategori;
  varians: VarianProduk[];
  fotos: FotoProduk[];
}

export function ProductCard({
  produk,
  varians,
  fotos,
}: ProductCardProps) {
  const activeVarians = varians.filter((v) => v.status === "AKTIF");
  const totalStok = activeVarians.reduce((acc, v) => acc + v.stok, 0);
  const minHarga =
    activeVarians.length > 0
      ? Math.min(...activeVarians.map((v) => v.harga))
      : 0;

  const mainFoto =
    fotos.find((f) => f.is_utama) ??
    [...fotos].sort((a, b) => a.urutan - b.urutan)[0];

  const primaryLevel = activeVarians[0]?.level_pedas ?? "Original";
  const isOutOfStock = totalStok <= 0;

  return (
    <article className="group flex flex-col rounded-2xl border border-[#F0E6DA] bg-[#FFFDF9] p-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B91C1C]/30 hover:shadow-md">
      {/* 1:1 Square Photo like Kartika Sari */}
      <Link
        href={`/produk/${produk.slug}`}
        className="relative aspect-square w-full overflow-hidden rounded-xl bg-stone-100"
      >
        {mainFoto ? (
          <Image
            src={mainFoto.url_foto}
            alt={mainFoto.alt_text || produk.nama_produk}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover transition-transform duration-300 group-hover:scale-105 ${
              isOutOfStock ? "opacity-60 grayscale-[30%]" : ""
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-stone-400">
            Foto belum tersedia
          </div>
        )}

        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
          {produk.is_unggulan && !isOutOfStock && (
            <span className="rounded-full bg-[#B91C1C] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white shadow-sm">
              Unggulan
            </span>
          )}
          {isOutOfStock && (
            <span className="rounded-full bg-stone-900/90 px-2.5 py-0.5 text-[10px] font-semibold text-white">
              Stok Habis
            </span>
          )}
        </div>

        <div className="absolute bottom-2.5 left-2.5">
          <SpiceBadge level={primaryLevel} />
        </div>
      </Link>

      {/* Clean Kartika Sari-inspired typography & single-row footer */}
      <div className="mt-3 flex flex-1 flex-col px-1">
        <Link href={`/produk/${produk.slug}`}>
          <h3 className="text-sm font-semibold leading-snug text-[#1C1917] line-clamp-2 transition-colors group-hover:text-[#B91C1C]">
            {produk.nama_produk}
          </h3>
        </Link>

        <p className="mt-1 text-[11px] text-[#57534E]">
          {produk.berat_gram}g • {activeVarians.length} varian
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div>
            <p className="text-[10px] text-stone-400">Mulai</p>
            <p className="text-base font-bold text-[#B91C1C]">
              {formatRupiah(minHarga)}
            </p>
          </div>

          <Link
            href={`/produk/${produk.slug}`}
            aria-label={`Beli ${produk.nama_produk}`}
            className="inline-flex h-8 items-center gap-1 rounded-full bg-amber-500 px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="sm:hidden lg:inline">Beli</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
