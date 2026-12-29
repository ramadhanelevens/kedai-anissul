"use client";

import { FormEvent, useState } from "react";
import { Edit3, Plus, Power } from "lucide-react";
import { LocalStoreState, Produk, VarianProduk } from "@/types";
import { formatRupiah, slugify } from "@/lib/format";

const REAL_PHOTO_PRESETS = [
  { label: "Original Kuah", url: "/images/products/seblak-original-bandung.jpg" },
  { label: "Kemasan Pouch", url: "/images/products/seblak-instan-pouch.jpg" },
  { label: "Tulang Rangu", url: "/images/products/seblak-tulang-rangu.jpg" },
  { label: "Seafood Komplit", url: "/images/products/seblak-seafood-komplit.jpg" },
  { label: "Seafood Dumpling", url: "/images/products/seblak-seafood-dumpling.jpg" },
  { label: "Ceker & Cilok", url: "/images/products/seblak-kerupuk-cilok.jpg" },
];

interface ProductManagerProps {
  store: LocalStoreState;
  onSaveProduk: (
    input: Omit<Produk, "produk_id" | "created_at" | "updated_at"> & {
      produk_id?: number;
    },
    fotoUtamaUrl?: string
  ) => { ok: boolean; error?: string };
  onSaveVarian: (
    input: Omit<VarianProduk, "varian_id"> & { varian_id?: number }
  ) => { ok: boolean; error?: string };
}

export function ProductManager({
  store,
  onSaveProduk,
  onSaveVarian,
}: ProductManagerProps) {
  const [editingProdukId, setEditingProdukId] = useState<number | undefined>();
  const [namaProduk, setNamaProduk] = useState("");
  const [slug, setSlug] = useState("");
  const [kategoriId, setKategoriId] = useState<number>(1);
  const [beratGram, setBeratGram] = useState(180);
  const [deskripsi, setDeskripsi] = useState("");
  const [komposisi, setKomposisi] = useState("");
  const [alergen, setAlergen] = useState("");
  const [isiPaket, setIsiPaket] = useState("");
  const [petunjukSaji, setPetunjukSaji] = useState("");
  const [infoSimpan, setInfoSimpan] = useState("");
  const [fotoUrl, setFotoUrl] = useState(REAL_PHOTO_PRESETS[0].url);
  const [isUnggulan, setIsUnggulan] = useState(false);
  const [produkMsg, setProdukMsg] = useState("");

  // Varian form
  const [varianProdukId, setVarianProdukId] = useState<number>(
    store.produk[0]?.produk_id ?? 1
  );
  const [namaVarian, setNamaVarian] = useState("");
  const [levelPedas, setLevelPedas] =
    useState<VarianProduk["level_pedas"]>("Pedas");
  const [harga, setHarga] = useState(18000);
  const [sku, setSku] = useState("");
  const [stokAwal, setStokAwal] = useState(20);
  const [varianMsg, setVarianMsg] = useState("");

  const startEditProduk = (p: Produk) => {
    const mainFoto = store.foto.find(
      (f) => f.produk_id === p.produk_id && f.is_utama
    );
    setEditingProdukId(p.produk_id);
    setNamaProduk(p.nama_produk);
    setSlug(p.slug);
    setKategoriId(p.kategori_id);
    setBeratGram(p.berat_gram);
    setDeskripsi(p.deskripsi);
    setKomposisi(p.komposisi);
    setAlergen(p.peringatan_alergen);
    setIsiPaket(p.isi_paket);
    setPetunjukSaji(p.petunjuk_saji);
    setInfoSimpan(p.informasi_simpan);
    setFotoUrl(mainFoto?.url_foto ?? REAL_PHOTO_PRESETS[0].url);
    setIsUnggulan(p.is_unggulan);
    setProdukMsg("");
  };

  const resetProdukForm = () => {
    setEditingProdukId(undefined);
    setNamaProduk("");
    setSlug("");
    setDeskripsi("");
    setKomposisi("");
    setAlergen("");
    setIsiPaket("");
    setPetunjukSaji("");
    setInfoSimpan("");
    setIsUnggulan(false);
  };

  const handleSubmitProduk = (e: FormEvent) => {
    e.preventDefault();
    const res = onSaveProduk(
      {
        produk_id: editingProdukId,
        kategori_id: kategoriId,
        nama_produk: namaProduk,
        slug: slug || slugify(namaProduk),
        deskripsi,
        komposisi,
        peringatan_alergen: alergen,
        isi_paket: isiPaket,
        berat_gram: Number(beratGram) || 150,
        petunjuk_saji: petunjukSaji,
        informasi_simpan: infoSimpan,
        is_unggulan: isUnggulan,
        status: "AKTIF",
      },
      fotoUrl
    );
    if (!res.ok) {
      setProdukMsg(res.error ?? "Gagal menyimpan produk.");
      return;
    }
    setProdukMsg("Produk berhasil disimpan.");
    resetProdukForm();
  };

  const handleToggleProdukStatus = (p: Produk) => {
    onSaveProduk({
      ...p,
      status: p.status === "AKTIF" ? "NONAKTIF" : "AKTIF",
    });
  };

  const handleSubmitVarian = (e: FormEvent) => {
    e.preventDefault();
    const res = onSaveVarian({
      produk_id: varianProdukId,
      nama_varian: namaVarian,
      level_pedas: levelPedas,
      harga: Number(harga),
      sku,
      stok: Number(stokAwal),
      berat_tambahan_gram: 0,
      status: "AKTIF",
    });
    if (!res.ok) {
      setVarianMsg(res.error ?? "Gagal menambah varian.");
      return;
    }
    setVarianMsg("Varian baru berhasil ditambahkan.");
    setNamaVarian("");
    setSku("");
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form Tambah/Edit Produk */}
        <form
          onSubmit={handleSubmitProduk}
          className="space-y-3 rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-7"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1C1917]">
              {editingProdukId ? "Edit Produk" : "Tambah Produk Baru"}
            </h3>
            {editingProdukId && (
              <button
                type="button"
                onClick={resetProdukForm}
                className="text-xs font-semibold text-[#B91C1C] hover:underline"
              >
                Batal Edit
              </button>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Nama Produk
              </label>
              <input
                required
                value={namaProduk}
                onChange={(e) => {
                  setNamaProduk(e.target.value);
                  if (!editingProdukId) setSlug(slugify(e.target.value));
                }}
                placeholder="Misal: Seblak Mercon Spesial"
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Slug (Unik)
              </label>
              <input
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="seblak-mercon-spesial"
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Kategori
              </label>
              <select
                value={kategoriId}
                onChange={(e) => setKategoriId(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              >
                {store.kategori.map((k) => (
                  <option key={k.kategori_id} value={k.kategori_id}>
                    {k.nama_kategori}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Berat Bersih (g)
              </label>
              <input
                type="number"
                min={1}
                required
                value={beratGram}
                onChange={(e) => setBeratGram(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Foto Utama
              </label>
              <select
                value={fotoUrl}
                onChange={(e) => setFotoUrl(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              >
                {REAL_PHOTO_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <textarea
            required
            rows={2}
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            placeholder="Deskripsi singkat produk..."
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={isiPaket}
              onChange={(e) => setIsiPaket(e.target.value)}
              placeholder="Isi kemasan (kerupuk, bumbu, dll)"
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
            <input
              required
              value={alergen}
              onChange={(e) => setAlergen(e.target.value)}
              placeholder="Peringatan alergen"
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
          <input
            required
            value={komposisi}
            onChange={(e) => setKomposisi(e.target.value)}
            placeholder="Komposisi bahan lengkap"
            className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={petunjukSaji}
              onChange={(e) => setPetunjukSaji(e.target.value)}
              placeholder="Petunjuk penyajian"
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
            <input
              required
              value={infoSimpan}
              onChange={(e) => setInfoSimpan(e.target.value)}
              placeholder="Informasi penyimpanan & masa simpan"
              className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 text-xs font-medium">
              <input
                type="checkbox"
                checked={isUnggulan}
                onChange={(e) => setIsUnggulan(e.target.checked)}
                className="accent-[#B91C1C]"
              />
              Tampilkan sebagai Produk Unggulan
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
            >
              <Plus className="h-3.5 w-3.5" />
              {editingProdukId ? "Simpan Perubahan" : "Tambah Produk"}
            </button>
          </div>
          {produkMsg && (
            <p className="text-xs font-medium text-[#B91C1C]">{produkMsg}</p>
          )}
        </form>

        {/* Form Tambah Varian */}
        <form
          onSubmit={handleSubmitVarian}
          className="space-y-3 rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-5"
        >
          <h3 className="text-sm font-bold text-[#1C1917]">
            Tambah Varian Produk (SKU Unik)
          </h3>

          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Produk Induk
            </label>
            <select
              value={varianProdukId}
              onChange={(e) => setVarianProdukId(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.produk.map((p) => (
                <option key={p.produk_id} value={p.produk_id}>
                  {p.nama_produk}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Nama Varian
              </label>
              <input
                required
                value={namaVarian}
                onChange={(e) => setNamaVarian(e.target.value)}
                placeholder="Misal: Level 3 Pedas"
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                SKU (Unik)
              </label>
              <input
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="KA-NEW-01"
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs uppercase"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Level Pedas
              </label>
              <select
                value={levelPedas}
                onChange={(e) =>
                  setLevelPedas(e.target.value as VarianProduk["level_pedas"])
                }
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              >
                <option value="Original">Original</option>
                <option value="Sedang">Sedang</option>
                <option value="Pedas">Pedas</option>
                <option value="Extra Pedas">Extra Pedas</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Harga (Rp)
              </label>
              <input
                type="number"
                min={0}
                required
                value={harga}
                onChange={(e) => setHarga(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#1C1917]">
                Stok Awal
              </label>
              <input
                type="number"
                min={0}
                required
                value={stokAwal}
                onChange={(e) => setStokAwal(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Varian
          </button>
          {varianMsg && (
            <p className="text-xs font-medium text-[#B91C1C]">{varianMsg}</p>
          )}
        </form>
      </div>

      {/* Daftar Produk & Varian */}
      <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5">
        <h3 className="text-sm font-bold text-[#1C1917]">
          Daftar Produk ({store.produk.length})
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F2ECE4] text-stone-500">
                <th className="py-2 font-semibold">Produk</th>
                <th className="py-2 font-semibold">Varian &amp; Harga</th>
                <th className="py-2 font-semibold">Status</th>
                <th className="py-2 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {store.produk.map((p) => {
                const vars = store.varian.filter(
                  (v) => v.produk_id === p.produk_id
                );
                return (
                  <tr key={p.produk_id} className="border-b border-[#FAF7F2]">
                    <td className="py-3 pr-3 align-top">
                      <p className="font-semibold text-[#1C1917]">
                        {p.nama_produk}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        /{p.slug} • {p.berat_gram}g
                      </p>
                    </td>
                    <td className="py-3 pr-3 align-top">
                      <div className="space-y-1">
                        {vars.map((v) => (
                          <div
                            key={v.varian_id}
                            className="text-[11px] text-[#57534E]"
                          >
                            <span className="font-medium text-[#1C1917]">
                              {v.nama_varian}
                            </span>{" "}
                            ({v.sku}) — {formatRupiah(v.harga)} • Stok:{" "}
                            <strong>{v.stok}</strong>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 pr-3 align-top">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          p.status === "AKTIF"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-stone-100 text-stone-500"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 text-right align-top">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditProduk(p)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E7E0D8] px-2.5 py-1 text-[11px] font-semibold text-[#1C1917] hover:bg-[#FAF7F2]"
                        >
                          <Edit3 className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleProdukStatus(p)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E7E0D8] px-2.5 py-1 text-[11px] font-semibold text-[#57534E] hover:bg-[#FAF7F2]"
                        >
                          <Power className="h-3 w-3" />
                          {p.status === "AKTIF" ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
