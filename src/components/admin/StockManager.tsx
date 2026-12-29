"use client";

import { FormEvent, useState } from "react";
import { Boxes } from "lucide-react";
import { JenisPerubahanStok, LocalStoreState } from "@/types";
import { formatDateId } from "@/lib/format";

interface StockManagerProps {
  store: LocalStoreState;
  adminId: number;
  onAdjustStock: (params: {
    varian_id: number;
    admin_id: number;
    jenis_perubahan: JenisPerubahanStok;
    jumlah: number;
    alasan: string;
  }) => { ok: boolean; error?: string };
}

export function StockManager({
  store,
  adminId,
  onAdjustStock,
}: StockManagerProps) {
  const [varianId, setVarianId] = useState<number>(
    store.varian[0]?.varian_id ?? 1
  );
  const [jenis, setJenis] = useState<JenisPerubahanStok>("MASUK");
  const [jumlah, setJumlah] = useState<number>(10);
  const [alasan, setAlasan] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onAdjustStock({
      varian_id: varianId,
      admin_id: adminId,
      jenis_perubahan: jenis,
      jumlah: Number(jumlah),
      alasan,
    });
    if (!res.ok) {
      setMessage(res.error ?? "Gagal memperbarui stok.");
      return;
    }
    setMessage("Stok berhasil diperbarui & dicatat ke RIWAYAT_STOK.");
    setAlasan("");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-5"
      >
        <div className="flex items-center gap-2">
          <Boxes className="h-4 w-4 text-[#B91C1C]" />
          <h3 className="text-sm font-bold text-[#1C1917]">
            Penyesuaian Stok Varian
          </h3>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#1C1917]">
            Pilih Varian (SKU)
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
                  {p?.nama_produk} — {v.nama_varian} (Stok: {v.stok})
                </option>
              );
            })}
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Jenis Perubahan
            </label>
            <select
              value={jenis}
              onChange={(e) => setJenis(e.target.value as JenisPerubahanStok)}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            >
              <option value="MASUK">MASUK (+ Stok)</option>
              <option value="KELUAR">KELUAR (- Stok)</option>
              <option value="PENYESUAIAN">PENYESUAIAN (Set Stok)</option>
              <option value="RETUR">RETUR (+ Kembali)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#1C1917]">
              Jumlah
            </label>
            <input
              type="number"
              min={0}
              required
              value={jumlah}
              onChange={(e) => setJumlah(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#1C1917]">
            Alasan / Keterangan
          </label>
          <input
            required
            value={alasan}
            onChange={(e) => setAlasan(e.target.value)}
            placeholder="Misal: Restok produksi batch #12"
            className="mt-1 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3 py-2 text-xs"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#B91C1C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
        >
          Simpan Perubahan Stok
        </button>

        {message && (
          <p className="text-xs font-medium text-[#B91C1C]">{message}</p>
        )}
      </form>

      <div className="rounded-2xl border border-[#E7E0D8] bg-white p-5 lg:col-span-7">
        <h3 className="text-sm font-bold text-[#1C1917]">
          Riwayat Mutasi Stok (`RIWAYAT_STOK`)
        </h3>
        <div className="mt-3 max-h-96 overflow-y-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#F2ECE4] text-stone-500">
                <th className="py-2 font-semibold">Waktu</th>
                <th className="py-2 font-semibold">Varian</th>
                <th className="py-2 font-semibold">Jenis</th>
                <th className="py-2 text-right font-semibold">Jml</th>
                <th className="py-2 text-right font-semibold">Stok Akhir</th>
                <th className="py-2 pl-3 font-semibold">Alasan</th>
              </tr>
            </thead>
            <tbody>
              {store.riwayatStok.map((log) => {
                const v = store.varian.find(
                  (vr) => vr.varian_id === log.varian_id
                );
                return (
                  <tr key={log.stok_id} className="border-b border-[#FAF7F2]">
                    <td className="py-2.5 text-stone-500">
                      {formatDateId(log.waktu)}
                    </td>
                    <td className="py-2.5 font-medium text-[#1C1917]">
                      {v?.sku ?? log.varian_id}
                    </td>
                    <td className="py-2.5">
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold">
                        {log.jenis_perubahan}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">{log.jumlah_perubahan}</td>
                    <td className="py-2.5 text-right font-bold">
                      {log.stok_setelah}
                    </td>
                    <td className="py-2.5 pl-3 text-stone-600">{log.alasan}</td>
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
