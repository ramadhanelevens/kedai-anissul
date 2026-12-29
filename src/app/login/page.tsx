"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  ArrowRight,
  KeyRound,
  LogOut,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { DEMO_CUSTOMER, useCustomerAuth } from "@/hooks/useCustomerAuth";

export default function CustomerLoginPage() {
  const router = useRouter();
  const { customer, loginCustomer, logoutCustomer } = useCustomerAuth();

  const [nama, setNama] = useState("");
  const [kontak, setKontak] = useState("");
  const [error, setError] = useState("");

  const fillDemoCustomer = () => {
    setNama(DEMO_CUSTOMER.nama_tampilan);
    setKontak(DEMO_CUSTOMER.kontak_opsional ?? "");
    setError("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = loginCustomer(nama, kontak);
    if (!res.ok) {
      setError(res.error ?? "Gagal masuk.");
      return;
    }
    router.push("/");
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:py-16">
      <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B91C1C] text-white">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h1
              className="text-xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Masuk Pelanggan
            </h1>
            <p className="text-xs text-[#57534E]">
              Simulasi akun pelanggan lokal (`PELANGGAN` — opsional)
            </p>
          </div>
        </div>

        {customer ? (
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <p className="font-semibold">
                Halo, {customer.nama_tampilan}!
              </p>
              {customer.kontak_opsional && (
                <p className="mt-0.5 text-xs text-emerald-800">
                  Kontak terdaftar: {customer.kontak_opsional}
                </p>
              )}
              <p className="mt-2 text-xs text-emerald-800">
                Akun demo pelanggan aktif di `localStorage` dan terhubung ke
                Navbar, halaman Kontak, dan ulasan produk.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/katalog"
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B91C1C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#991B1B]"
              >
                Lihat Katalog
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={logoutCustomer}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D8] bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-stone-100"
              >
                <LogOut className="h-3.5 w-3.5 text-[#B91C1C]" />
                Keluar
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Sparkles className="h-3.5 w-3.5" />
                Demo Akun Pelanggan
              </div>
              <p className="mt-1 text-xs text-amber-800">
                Klik tombol di bawah untuk mengisi akun demo{" "}
                <strong>{DEMO_CUSTOMER.nama_tampilan}</strong> (
                <code>{DEMO_CUSTOMER.kontak_opsional}</code>).
              </p>
              <button
                type="button"
                onClick={fillDemoCustomer}
                className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-950"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Isi Akun Demo Pelanggan
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="nama"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Nama Tampilan
                </label>
                <input
                  id="nama"
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Anisa Putri"
                  className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="kontak"
                  className="block text-xs font-semibold text-[#1C1917]"
                >
                  Email / Kontak Opsional
                </label>
                <input
                  id="kontak"
                  type="text"
                  value={kontak}
                  onChange={(e) => setKontak(e.target.value)}
                  placeholder="anisa@demo.id (opsional)"
                  className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
                />
              </div>

              {error && (
                <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full border-b-4 border-[#7F1D1D] bg-[#B91C1C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B]"
              >
                <UserCheck className="h-4 w-4" />
                Masuk sebagai Pelanggan
              </button>
            </form>

            <p className="mt-4 text-center text-[11px] text-stone-400">
              Checkout langsung tersedia di website Kedai Anissul.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
