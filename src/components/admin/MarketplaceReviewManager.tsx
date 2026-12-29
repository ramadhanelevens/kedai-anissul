"use client";

import { FormEvent, useState } from "react";
import { ExternalLink, Link2, Plus, Star } from "lucide-react";
import { LocalStoreState, TautanMarketplace, Ulasan } from "@/types";
import { formatDateId } from "@/lib/format";

interface MarketplaceReviewManagerProps {
  store: LocalStoreState;
  onUpsertLink: (
    input: Omit<TautanMarketplace, "tautan_id"> & { tautan_id?: number }
  ) => void;
  onAddReview: (input: Omit<Ulasan, "ulasan_id">) => void;
}

export function MarketplaceReviewManager({
  store,
  onUpsertLink,
  onAddReview,
}: MarketplaceReviewManagerProps) {
  const [produkId, setProdukId] = useState<number>(
    store.produk[0]?.produk_id ?? 1
  );
  const [marketplaceId, setMarketplaceId] = useState<number>(
    store.marketplace[0]?.marketplace_id ?? 1
  );
  const [urlProduk, setUrlProduk] = useState("");
  const [linkMsg, setLinkMsg] = useState("");

  // Review state
  const [revProdukId, setRevProdukId] = useState<number>(
    store.produk[0]?.produk_id ?? 1
  );
  const [revMpId, setRevMpId] = useState<number>(
    store.marketplace[0]?.marketplace_id ?? 1
  );
  const [namaPengulas, setNamaPengulas] = useState("");
  const [rating, setRating] = useState(5);
  const [isiUlasan, setIsiUlasan] = useState("");
  const [revMsg, setRevMsg] = useState("");

  const handleLinkSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!urlProduk.trim()) return;
    onUpsertLink({
      marketplace_id: marketplaceId,
      produk_id: produkId,
      varian_id: null,
      url_produk: urlProduk.trim(),
      tanggal_verifikasi: new Date().toISOString().slice(0, 10),
      status: "AKTIF",
    });
    setUrlProduk("");
    setLinkMsg("Tautan marketplace berhasil ditambahkan.");
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mp = store.marketplace.find((m) => m.marketplace_id === revMpId);
    onAddReview({
      produk_id: revProdukId,
      marketplace_id: revMpId,
      nama_pengulas: namaPengulas.trim(),
      rating: Number(rating),
      isi_ulasan: isiUlasan.trim(),
      tanggal_ulasan: new Date().toISOString().slice(0, 10),
      sumber_url: mp?.url_toko ?? "https://shopee.co.id/kedaianissul.official",
    });
    setNamaPengulas("");
    setIsiUlasan("");
    setRevMsg("Ulasan marketplace berhasil dicatat.");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Tautan Marketplace */}
      <div className="space-y-4 rounded-2xl border border-[#E7E0D8] bg-white p-5">
        <div className="flex items-center gap-2">
          <Link2 className="h-4 w-4 text-[#B91C1C]" />
          <h3 className="text-sm font-bold text-[#1C1917]">
            Tautan Produk Marketplace (`TAUTAN_MARKETPLACE`)
          </h3>
        </div>

        <form onSubmit={handleLinkSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={produkId}
              onChange={(e) => setProdukId(Number(e.target.value))}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.produk.map((p) => (
                <option key={p.produk_id} value={p.produk_id}>
                  {p.nama_produk}
                </option>
              ))}
            </select>
            <select
              value={marketplaceId}
              onChange={(e) => setMarketplaceId(Number(e.target.value))}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.marketplace.map((m) => (
                <option key={m.marketplace_id} value={m.marketplace_id}>
                  {m.nama_platform}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <input
              type="url"
              required
              value={urlProduk}
              onChange={(e) => setUrlProduk(e.target.value)}
              placeholder="https://shopee.co.id/..."
              className="flex-1 rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-[#B91C1C] px-3.5 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Tambah
            </button>
          </div>
          {linkMsg && (
            <p className="text-xs font-medium text-[#B91C1C]">{linkMsg}</p>
          )}
        </form>

        <div className="space-y-2 border-t border-[#F2ECE4] pt-3 text-xs">
          {store.tautanMarketplace.map((t) => {
            const p = store.produk.find((pr) => pr.produk_id === t.produk_id);
            const mp = store.marketplace.find(
              (m) => m.marketplace_id === t.marketplace_id
            );
            return (
              <div
                key={t.tautan_id}
                className="flex items-center justify-between rounded-xl bg-[#FAF7F2] px-3 py-2"
              >
                <div>
                  <p className="font-semibold text-[#1C1917]">
                    {p?.nama_produk} ({mp?.nama_platform})
                  </p>
                  <p className="text-[11px] text-stone-500">
                    Verifikasi: {t.tanggal_verifikasi}
                  </p>
                </div>
                <a
                  href={t.url_produk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#B91C1C] hover:underline"
                >
                  Buka
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kurasi Ulasan */}
      <div className="space-y-4 rounded-2xl border border-[#E7E0D8] bg-white p-5">
        <div className="flex items-center gap-2">
          <Star className="h-4 w-4 text-amber-500" />
          <h3 className="text-sm font-bold text-[#1C1917]">
            Kurasi Ulasan Asli Marketplace (`ULASAN`)
          </h3>
        </div>

        <form onSubmit={handleReviewSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <select
              value={revProdukId}
              onChange={(e) => setRevProdukId(Number(e.target.value))}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.produk.map((p) => (
                <option key={p.produk_id} value={p.produk_id}>
                  {p.nama_produk}
                </option>
              ))}
            </select>
            <select
              value={revMpId}
              onChange={(e) => setRevMpId(Number(e.target.value))}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.marketplace.map((m) => (
                <option key={m.marketplace_id} value={m.marketplace_id}>
                  {m.nama_platform}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              required
              value={namaPengulas}
              onChange={(e) => setNamaPengulas(e.target.value)}
              placeholder="Nama pengulas"
              className="sm:col-span-2 rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  Rating {r} ★
                </option>
              ))}
            </select>
          </div>
          <textarea
            required
            rows={2}
            value={isiUlasan}
            onChange={(e) => setIsiUlasan(e.target.value)}
            placeholder="Salin ulasan terverifikasi dari marketplace..."
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Simpan Ulasan
          </button>
          {revMsg && (
            <p className="text-xs font-medium text-[#B91C1C]">{revMsg}</p>
          )}
        </form>

        <div className="space-y-2 border-t border-[#F2ECE4] pt-3 text-xs">
          {store.ulasan.slice(0, 4).map((u) => (
            <div key={u.ulasan_id} className="rounded-xl bg-[#FAF7F2] p-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#1C1917]">
                  {u.nama_pengulas} ({u.rating}★)
                </span>
                <span className="text-[11px] text-stone-400">
                  {formatDateId(u.tanggal_ulasan)}
                </span>
              </div>
              <p className="mt-1 text-stone-600">{u.isi_ulasan}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
