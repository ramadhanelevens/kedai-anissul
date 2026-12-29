"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { useLocalStore } from "@/hooks/useLocalStore";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";

export default function KontakPage() {
  const { store } = useLocalStore();
  const { customer } = useCustomerAuth();
  const activeMarketplaces = store.marketplace.filter(
    (m) => m.status === "AKTIF"
  );

  const [pesan, setPesan] = useState("");
  const [terkirim, setTerkirim] = useState(false);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!pesan.trim()) return;
    setTerkirim(true);
    setPesan("");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="border-b border-[#E7E0D8] pb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
          Layanan Pelanggan
        </span>
        <h1
          className="mt-1 text-3xl font-bold text-[#1C1917]"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          Hubungi Kedai Anissul
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#57534E]">
          Punya pertanyaan seputar varian, ketersediaan stok, atau kendala
          tautan produk? Hubungi admin kami melalui kanal resmi berikut.
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#1C1917]">
            Informasi Operasional Toko
          </h2>

          <ul className="mt-5 space-y-4 text-sm text-[#57534E]">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
              <div>
                <p className="font-semibold text-[#1C1917]">Lokasi Produksi</p>
                <p>Kota Bandung, Jawa Barat (Pengiriman seluruh Indonesia)</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
              <div>
                <p className="font-semibold text-[#1C1917]">
                  Jam Operasional Admin
                </p>
                <p>Senin – Sabtu, 08.00 – 17.00 WIB</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
              <div>
                <p className="font-semibold text-[#1C1917]">Email Resmi</p>
                <p>halo@kedaianissul.id</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#B91C1C]" />
              <div>
                <p className="font-semibold text-[#1C1917]">
                  Chat Pesanan &amp; Komplain
                </p>
                <p>
                  Untuk respon tercepat terkait pesanan, gunakan fitur chat
                  langsung pada toko marketplace kami.
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          {/* Simulasi Pesan Pelanggan (terhubung ke PELANGGAN) */}
          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[#1C1917]">
                Simulasi Pertanyaan Pelanggan
              </h2>
              {!customer && (
                <Link
                  href="/login"
                  className="text-xs font-semibold text-[#B91C1C] hover:underline"
                >
                  Masuk Demo →
                </Link>
              )}
            </div>

            {customer && (
              <p className="mt-1.5 text-xs text-emerald-700 font-medium">
                Terhubung sebagai <strong>{customer.nama_tampilan}</strong>
                {customer.kontak_opsional
                  ? ` (${customer.kontak_opsional})`
                  : ""}
              </p>
            )}

            <form onSubmit={handleSendMessage} className="mt-4 space-y-3">
              <textarea
                required
                rows={3}
                value={pesan}
                onChange={(e) => {
                  setPesan(e.target.value);
                  setTerkirim(false);
                }}
                placeholder={
                  customer
                    ? `Halo admin, saya ${customer.nama_tampilan} ingin bertanya tentang...`
                    : "Tulis pertanyaan seputar produk atau stok..."
                }
                className="w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-xs text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#991B1B]"
              >
                <Send className="h-3.5 w-3.5" />
                Kirim Simulasi Pesan
              </button>
              {terkirim && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  Pesan simulasi tercatat untuk{" "}
                  {customer?.nama_tampilan ?? "Pengunjung"}. Untuk transaksi
                  resmi, gunakan chat marketplace.
                </p>
              )}
            </form>
          </div>

          <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 sm:p-8">
            <h2 className="text-lg font-bold text-[#1C1917]">
              Toko Resmi Marketplace
            </h2>
            <div className="mt-4 space-y-3">
              {activeMarketplaces.map((mp) => (
                <a
                  key={mp.marketplace_id}
                  href={mp.url_toko}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#E7E0D8] bg-[#FAF7F2] px-4 py-3.5 transition-colors hover:border-[#B91C1C]"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
                      {mp.nama_platform}
                    </p>
                    <p className="text-sm font-bold text-[#1C1917]">
                      {mp.nama_toko}
                    </p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#B91C1C]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
