"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { formatDateId, formatRupiah } from "@/lib/format";

function OrderReceiptContent() {
  const params = useParams<{ nomor: string }>();
  const nomor = decodeURIComponent(params?.nomor ?? "");
  const { store } = useLocalStore();

  const order = store.pesanan.find(
    (p) =>
      p.nomor_pesanan_marketplace.toLowerCase() === nomor.toLowerCase()
  );

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold text-[#1C1917]">
          Pesanan tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Nomor pesanan <strong>{nomor}</strong> tidak ditemukan di penyimpanan
          browser ini.
        </p>
        <Link
          href="/katalog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali Belanja
        </Link>
      </div>
    );
  }

  const pelanggan = store.pelanggan.find(
    (c) => c.pelanggan_id === order.pelanggan_id
  );
  const details = store.detailPesanan.filter(
    (d) => d.pesanan_id === order.pesanan_id
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-3xl border border-[#E7E0D8] bg-[#FFFDF9] p-6 ring-1 ring-inset ring-[#F2ECE4] sm:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <span className="mt-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
            Status: {order.status_pesanan}
          </span>
          <h1
            className="mt-2 text-2xl font-bold text-[#1C1917] sm:text-3xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Pesanan Berhasil Dibuat!
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">
            Nomor Pesanan:{" "}
            <strong className="text-[#B91C1C]">
              {order.nomor_pesanan_marketplace}
            </strong>{" "}
            • {formatDateId(order.tanggal_pesanan)}
          </p>
        </div>

        {/* Instruksi Pembayaran Simulasi */}
        <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-950">
          <div className="flex items-center gap-2 font-bold">
            <CreditCard className="h-4 w-4 text-amber-800" />
            Metode Pembayaran: {order.metode_pembayaran ?? "QRIS"}
          </div>
          <p className="mt-1 leading-relaxed text-amber-900">
            {order.metode_pembayaran === "COD"
              ? "Siapkan uang tunai sejumlah total bayar saat kurir mengantarkan paket ke alamat Anda."
              : order.metode_pembayaran === "TRANSFER_BCA"
                ? "Silakan transfer ke Rekening BCA 7750-8819-20 a.n. Kedai Anissul Bandung sesuai total bayar."
                : "Pindai kode QRIS Kedai Anissul di aplikasi e-wallet/m-banking Anda sesuai total bayar."}
          </p>
        </div>

        {/* Info Pengiriman */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#E7E0D8] bg-white p-4 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-[#1C1917]">
              <MapPin className="h-3.5 w-3.5 text-[#B91C1C]" />
              Penerima &amp; Alamat
            </p>
            <p className="mt-2 font-semibold text-[#1C1917]">
              {pelanggan?.nama_tampilan ?? "Pelanggan"}
            </p>
            {pelanggan?.kontak_opsional && (
              <p className="text-stone-500">{pelanggan.kontak_opsional}</p>
            )}
            <p className="mt-1 text-[#57534E]">
              {order.alamat_pengiriman || "Bandung, Jawa Barat"}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E7E0D8] bg-white p-4 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-[#1C1917]">
              <PackageCheck className="h-3.5 w-3.5 text-[#B91C1C]" />
              Pengiriman &amp; Catatan
            </p>
            <p className="mt-2 font-semibold text-[#1C1917]">
              Kurir: {order.kurir ?? "JNE REG"}
            </p>
            <p className="mt-1 text-[#57534E]">
              Catatan: {order.catatan || "Tidak ada catatan tambahan."}
            </p>
          </div>
        </div>

        {/* Rincian Item */}
        <div className="mt-6 rounded-2xl border border-[#E7E0D8] bg-white p-5">
          <h2 className="text-sm font-bold text-[#1C1917]">Rincian Produk</h2>
          <div className="mt-3 space-y-2.5 border-b border-[#F2ECE4] pb-3 text-xs">
            {details.map((d) => (
              <div key={d.detail_id} className="flex justify-between gap-2">
                <span className="text-[#57534E]">
                  {d.nama_produk_snapshot} × {d.jumlah}
                </span>
                <span className="font-semibold text-[#1C1917]">
                  {formatRupiah(d.subtotal)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-1.5 text-xs text-[#57534E]">
            <div className="flex justify-between">
              <span>Total Produk</span>
              <span>{formatRupiah(order.total_produk)}</span>
            </div>
            <div className="flex justify-between">
              <span>Ongkos Kirim</span>
              <span>
                {order.biaya_pengiriman === 0
                  ? "Gratis"
                  : formatRupiah(order.biaya_pengiriman)}
              </span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold text-[#1C1917]">
              <span>Total Bayar</span>
              <span className="text-[#B91C1C]">
                {formatRupiah(order.total_bayar)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 rounded-full border-b-4 border-[#7F1D1D] bg-[#B91C1C] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#991B1B]"
          >
            <ShoppingBag className="h-4 w-4" />
            Belanja Lagi
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-5 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-stone-50"
          >
            Pantau di Panel Admin
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderReceiptPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-12 text-sm text-[#57534E]">
          Memuat rincian pesanan...
        </div>
      }
    >
      <OrderReceiptContent />
    </Suspense>
  );
}
