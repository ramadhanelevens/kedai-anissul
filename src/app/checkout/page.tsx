"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";
import { formatRupiah } from "@/lib/format";

const COURIER_OPTIONS = [
  { id: "JNE REG", label: "JNE Reguler (2–3 hari)", cost: 12000 },
  { id: "SiCepat REG", label: "SiCepat Reguler (2–3 hari)", cost: 11000 },
  { id: "J&T Express", label: "J&T Express (1–2 hari)", cost: 14000 },
  {
    id: "Ambil di Toko (Bandung)",
    label: "Ambil Langsung di Kedai Anissul Bandung",
    cost: 0,
  },
] as const;

const PAYMENT_OPTIONS = [
  {
    id: "QRIS",
    label: "QRIS Instan",
    desc: "Scan via GoPay, OVO, DANA, ShopeePay, atau m-Banking",
  },
  {
    id: "TRANSFER_BCA",
    label: "Transfer Bank BCA",
    desc: "Konfirmasi otomatis ke rekening resmi Kedai Anissul",
  },
  {
    id: "COD",
    label: "Bayar di Tempat (COD)",
    desc: "Bayar tunai ke kurir saat paket tiba di alamat tujuan",
  },
] as const;

export default function CheckoutPage() {
  const router = useRouter();
  const { store, placeDirectOrder } = useLocalStore();
  const { customer } = useCustomerAuth();

  const [namaPenerima, setNamaPenerima] = useState(
    () => customer?.nama_tampilan ?? ""
  );
  const [telepon, setTelepon] = useState(
    () => customer?.kontak_opsional ?? ""
  );
  const [alamat, setAlamat] = useState("");
  const [kurirId, setKurirId] = useState<string>(COURIER_OPTIONS[0].id);
  const [metodeBayar, setMetodeBayar] = useState<string>(PAYMENT_OPTIONS[0].id);
  const [catatan, setCatatan] = useState("");
  const [error, setError] = useState("");

  const cartLines = useMemo(() => {
    return store.cart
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
        const mainFoto = store.foto.find(
          (f) => f.produk_id === produk.produk_id && f.is_utama
        );
        return {
          item,
          varian,
          produk,
          mainFoto,
          subtotal: varian.harga * item.qty,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [store.cart, store.foto, store.produk, store.varian]);

  const selectedCourier =
    COURIER_OPTIONS.find((c) => c.id === kurirId) ?? COURIER_OPTIONS[0];
  const subtotalProduk = cartLines.reduce((sum, l) => sum + l.subtotal, 0);
  const totalBayar = subtotalProduk + selectedCourier.cost;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = placeDirectOrder({
      nama_penerima: namaPenerima,
      telepon,
      alamat_pengiriman: alamat,
      kurir: selectedCourier.id,
      biaya_pengiriman: selectedCourier.cost,
      metode_pembayaran: metodeBayar,
      catatan,
    });
    if (!res.ok || !res.nomor_pesanan) {
      setError(res.error ?? "Gagal memproses pesanan.");
      return;
    }
    router.push(`/pesanan/${encodeURIComponent(res.nomor_pesanan)}`);
  };

  if (cartLines.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6">
        <div className="rounded-3xl border border-[#E7E0D8] bg-white p-10">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#B91C1C]" />
          <h1
            className="mt-4 text-2xl font-bold text-[#1C1917]"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Belum ada produk untuk di-checkout
          </h1>
          <p className="mt-2 text-sm text-[#57534E]">
            Tambahkan seblak instan ke keranjang terlebih dahulu sebelum mengisi
            data pengiriman.
          </p>
          <Link
            href="/katalog"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
          >
            Pilih Produk di Katalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/keranjang"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke Keranjang
      </Link>

      <div className="mt-3 border-b border-[#E7E0D8] pb-5">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
          Pemesanan Langsung Website
        </span>
        <h1
          className="mt-1 text-2xl font-bold text-[#1C1917] sm:text-3xl"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Checkout Pesanan Kedai Anissul
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-12"
      >
        {/* Kolom Kiri: Data Pengiriman & Pembayaran */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#B91C1C]" />
              <h2 className="text-base font-bold text-[#1C1917]">
                Data Penerima &amp; Alamat Pengiriman
              </h2>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="nama"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Nama Lengkap Penerima
                </label>
                <input
                  id="nama"
                  type="text"
                  required
                  value={namaPenerima}
                  onChange={(e) => setNamaPenerima(e.target.value)}
                  placeholder="Contoh: Anisa Putri"
                  className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="telepon"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  No. WhatsApp / Kontak
                </label>
                <input
                  id="telepon"
                  type="text"
                  required
                  value={telepon}
                  onChange={(e) => setTelepon(e.target.value)}
                  placeholder="0812xxxxxxxx"
                  className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="alamat"
                className="block text-xs font-semibold text-[#1C1917]"
              >
                Alamat Lengkap (Jalan, RT/RW, Kecamatan, Kota, Kode Pos)
              </label>
              <textarea
                id="alamat"
                required
                rows={3}
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Jl. Merdeka No. 12, Kec. Coblong, Kota Bandung, 40132"
                className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="catatan"
                className="block text-xs font-semibold text-[#1C1917]"
              >
                Catatan untuk Toko (Opsional)
              </label>
              <input
                id="catatan"
                type="text"
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Contoh: Tambah bubble wrap, kirim sore hari"
                className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
              />
            </div>
          </div>

          {/* Kurir Pengiriman */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6">
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#B91C1C]" />
              <h2 className="text-base font-bold text-[#1C1917]">
                Pilih Pengiriman
              </h2>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {COURIER_OPTIONS.map((opt) => {
                const active = opt.id === kurirId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setKurirId(opt.id)}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#B91C1C] bg-red-50/70 ring-1 ring-[#B91C1C]"
                        : "border-[#E7E0D8] bg-[#FAF7F2]/60 hover:border-stone-300"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#1C1917]">
                        {opt.id}
                      </p>
                      <p className="text-[11px] text-[#57534E]">{opt.label}</p>
                    </div>
                    <span className="text-xs font-bold text-[#B91C1C]">
                      {opt.cost === 0 ? "Gratis" : formatRupiah(opt.cost)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Metode Pembayaran */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[#B91C1C]" />
              <h2 className="text-base font-bold text-[#1C1917]">
                Metode Pembayaran
              </h2>
            </div>

            <div className="mt-4 space-y-2.5">
              {PAYMENT_OPTIONS.map((opt) => {
                const active = opt.id === metodeBayar;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMetodeBayar(opt.id)}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition-all ${
                      active
                        ? "border-[#B91C1C] bg-red-50/70 ring-1 ring-[#B91C1C]"
                        : "border-[#E7E0D8] bg-[#FAF7F2]/60 hover:border-stone-300"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#1C1917]">
                        {opt.label}
                      </p>
                      <p className="text-[11px] text-[#57534E]">{opt.desc}</p>
                    </div>
                    {active && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Ringkasan Pesanan */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#E7E0D8] bg-[#FFFDF9] p-6 ring-1 ring-inset ring-[#F2ECE4]">
            <h2
              className="text-lg font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Ringkasan Pesanan ({cartLines.length} varian)
            </h2>

            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto border-b border-[#E7E0D8] pb-4 pr-1">
              {cartLines.map(({ item, varian, produk, mainFoto, subtotal }) => (
                <div
                  key={varian.varian_id}
                  className="flex items-center gap-3 text-xs"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                    {mainFoto && (
                      <Image
                        src={mainFoto.url_foto}
                        alt={produk.nama_produk}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-[#1C1917]">
                      {produk.nama_produk}
                    </p>
                    <p className="text-[11px] text-[#57534E]">
                      {varian.nama_varian} × {item.qty}
                    </p>
                  </div>
                  <span className="font-bold text-[#1C1917]">
                    {formatRupiah(subtotal)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-b border-[#E7E0D8] pb-4 text-xs text-[#57534E]">
              <div className="flex justify-between">
                <span>Subtotal Produk</span>
                <span className="font-semibold text-[#1C1917]">
                  {formatRupiah(subtotalProduk)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Ongkos Kirim ({selectedCourier.id})</span>
                <span className="font-semibold text-[#1C1917]">
                  {selectedCourier.cost === 0
                    ? "Gratis"
                    : formatRupiah(selectedCourier.cost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-base font-bold text-[#1C1917]">
                <span>Total Bayar</span>
                <span className="text-[#B91C1C]">
                  {formatRupiah(totalBayar)}
                </span>
              </div>
            </div>

            {error && (
              <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#92400E] bg-amber-500 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:border-[#7F1D1D] hover:bg-[#B91C1C]"
            >
              <CheckCircle2 className="h-4 w-4" />
              Buat Pesanan Sekarang
            </button>

            <p className="mt-3 text-center text-[11px] text-stone-400">
              Stok varian otomatis berkurang &amp; pesanan tercatat di sistem
              toko Kedai Anissul.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
