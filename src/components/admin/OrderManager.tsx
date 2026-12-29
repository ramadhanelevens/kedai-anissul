"use client";

import { FormEvent, useState } from "react";
import { ClipboardList, Plus } from "lucide-react";
import { LocalStoreState, StatusPesanan } from "@/types";
import { formatDateId, formatRupiah } from "@/lib/format";

interface OrderManagerProps {
  store: LocalStoreState;
  adminId: number;
  onAddOrder: (params: {
    marketplace_id: number;
    nomor_pesanan_marketplace: string;
    nama_pelanggan: string;
    status_pesanan: StatusPesanan;
    varian_id: number;
    jumlah: number;
    biaya_pengiriman: number;
    diskon: number;
    catatan: string;
    admin_id: number;
  }) => { ok: boolean; error?: string };
  onUpdateOrderStatus: (pesanan_id: number, status: StatusPesanan) => void;
}

const STATUS_OPTIONS: StatusPesanan[] = [
  "BARU",
  "DIPROSES",
  "DIKIRIM",
  "SELESAI",
  "BATAL",
];

export function OrderManager({
  store,
  adminId,
  onAddOrder,
  onUpdateOrderStatus,
}: OrderManagerProps) {
  const [marketplaceId, setMarketplaceId] = useState<number>(
    store.marketplace[0]?.marketplace_id ?? 1
  );
  const [noPesanan, setNoPesanan] = useState("");
  const [namaPelanggan, setNamaPelanggan] = useState("");
  const [varianId, setVarianId] = useState<number>(
    store.varian[0]?.varian_id ?? 1
  );
  const [jumlah, setJumlah] = useState(1);
  const [ongkir, setOngkir] = useState(12000);
  const [diskon, setDiskon] = useState(0);
  const [catatan, setCatatan] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onAddOrder({
      marketplace_id: marketplaceId,
      nomor_pesanan_marketplace: noPesanan,
      nama_pelanggan: namaPelanggan,
      status_pesanan: "BARU",
      varian_id: varianId,
      jumlah: Number(jumlah),
      biaya_pengiriman: Number(ongkir),
      diskon: Number(diskon),
      catatan,
      admin_id: adminId,
    });
    if (!res.ok) {
      setMsg(res.error ?? "Gagal mencatat pesanan.");
      return;
    }
    setMsg("Pesanan tercatat & snapshot item tersimpan.");
    setNoPesanan("");
    setNamaPelanggan("");
    setCatatan("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-4"
      >
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-[#B91C1C]" />
          <h3 className="text-sm font-bold text-[#1C1917]">
            Catat Pesanan Marketplace
          </h3>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Marketplace
            </label>
            <select
              value={marketplaceId}
              onChange={(e) => setMarketplaceId(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              {store.marketplace.map((m) => (
                <option key={m.marketplace_id} value={m.marketplace_id}>
                  {m.nama_platform}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              No. Pesanan (Unik)
            </label>
            <input
              required
              value={noPesanan}
              onChange={(e) => setNoPesanan(e.target.value)}
              placeholder="SHP-261216-001"
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs uppercase"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#1C1917]">
            Nama Pembeli (Opsional)
          </label>
          <input
            value={namaPelanggan}
            onChange={(e) => setNamaPelanggan(e.target.value)}
            placeholder="Budi Santoso"
            className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-[#1C1917]">
            Varian Produk
          </label>
          <select
            value={varianId}
            onChange={(e) => setVarianId(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          >
            {store.varian.map((v) => {
              const p = store.produk.find((pr) => pr.produk_id === v.produk_id);
              return (
                <option key={v.varian_id} value={v.varian_id}>
                  {p?.nama_produk} — {v.nama_varian} ({formatRupiah(v.harga)})
                </option>
              );
            })}
          </select>
        </div>

        <div className="grid gap-3 grid-cols-3">
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">Qty</label>
            <input
              type="number"
              min={1}
              required
              value={jumlah}
              onChange={(e) => setJumlah(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-2.5 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Ongkir
            </label>
            <input
              type="number"
              min={0}
              value={ongkir}
              onChange={(e) => setOngkir(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-2.5 py-2 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Diskon
            </label>
            <input
              type="number"
              min={0}
              value={diskon}
              onChange={(e) => setDiskon(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-2.5 py-2 text-xs"
            />
          </div>
        </div>

        <input
          value={catatan}
          onChange={(e) => setCatatan(e.target.value)}
          placeholder="Catatan pesanan (opsional)"
          className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
        />

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#B91C1C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
        >
          <Plus className="h-3.5 w-3.5" />
          Catat Pesanan
        </button>

        {msg && <p className="text-xs font-medium text-[#B91C1C]">{msg}</p>}
      </form>

      {/* Daftar Pesanan */}
      <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-8">
        <h3 className="text-sm font-bold text-[#1C1917]">
          Pemantauan Pesanan Toko ({store.pesanan.length})
        </h3>
        <div className="mt-3 space-y-3">
          {store.pesanan.map((order) => {
            const mp = store.marketplace.find(
              (m) => m.marketplace_id === order.marketplace_id
            );
            const pel = store.pelanggan.find(
              (c) => c.pelanggan_id === order.pelanggan_id
            );
            const details = store.detailPesanan.filter(
              (d) => d.pesanan_id === order.pesanan_id
            );
            return (
              <div
                key={order.pesanan_id}
                className="rounded-2xl border border-[#F2ECE4] bg-[#FAF7F2]/60 p-4 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-bold text-[#1C1917]">
                      {order.nomor_pesanan_marketplace}
                    </span>
                    <span className="ml-2 rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-stone-600 border border-[#E7E0D8]">
                      {mp?.nama_platform}
                    </span>
                    <span className="ml-2 text-stone-500">
                      {formatDateId(order.tanggal_pesanan)}
                    </span>
                  </div>

                  <select
                    value={order.status_pesanan}
                    onChange={(e) =>
                      onUpdateOrderStatus(
                        order.pesanan_id,
                        e.target.value as StatusPesanan
                      )
                    }
                    className="rounded-lg border border-[#E7E0D8] bg-white px-2.5 py-1 text-xs font-semibold text-[#1C1917]"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-2.5 space-y-1 text-stone-600">
                  {details.map((d) => (
                    <p key={d.detail_id}>
                      • {d.nama_produk_snapshot} × {d.jumlah} (
                      {formatRupiah(d.subtotal)})
                    </p>
                  ))}
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E7E0D8] pt-2 text-[11px] text-stone-500">
                  <span>
                    Pembeli: <strong>{pel?.nama_tampilan ?? "Anonim"}</strong>
                    {order.kurir ? ` • ${order.kurir}` : ""}
                    {order.metode_pembayaran
                      ? ` (${order.metode_pembayaran})`
                      : ""}
                    {order.alamat_pengiriman
                      ? ` • ${order.alamat_pengiriman}`
                      : ""}
                    {order.catatan ? ` • Catatan: ${order.catatan}` : ""}
                  </span>
                  <span className="text-xs font-bold text-[#B91C1C]">
                    Total Bayar: {formatRupiah(order.total_bayar)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
