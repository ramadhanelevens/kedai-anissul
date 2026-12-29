"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useCustomerAuth } from "@/hooks/useCustomerAuth";
import { useLocalStore } from "@/hooks/useLocalStore";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/katalog", label: "Belanja" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/faq", label: "FAQ & Penyajian" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { customer } = useCustomerAuth();
  const { store } = useLocalStore();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const firstName = customer?.nama_tampilan.split(" ")[0];
  const cartCount = store.cart.reduce((sum, item) => sum + item.qty, 0);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    setOpen(false);
    router.push(q ? `/katalog?q=${encodeURIComponent(q)}` : "/katalog");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E0D8]/80 bg-[#FAF7F2]/95 backdrop-blur-md">
      {/* Desktop: Kartika Sari-inspired 3-pill crimson segmented header */}
      <div className="mx-auto hidden max-w-6xl items-center justify-between gap-3 px-6 py-3 md:flex">
        {/* Left Pill: Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full bg-[#B91C1C] px-3.5 py-1.5 text-white shadow-sm transition-transform hover:scale-[1.02]"
        >
          <BrandLogo size="sm" />
          <span
            className="text-base font-bold tracking-tight pr-1"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Kedai Anissul
          </span>
        </Link>

        {/* Center Pill: Navigation Links */}
        <nav className="flex items-center gap-1 rounded-full bg-[#B91C1C] px-2 py-1.5 shadow-sm">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-amber-500 text-white shadow-sm"
                    : "text-red-50 hover:bg-[#991B1B] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Pill: Search + Customer Account + Catalog + Admin */}
        <div className="flex items-center gap-1.5 rounded-full bg-[#B91C1C] px-2.5 py-1.5 text-white shadow-sm">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari seblak..."
                className="w-32 rounded-full bg-white px-3 py-1 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Tutup pencarian"
                className="ml-1 rounded-full p-1 text-red-100 hover:bg-[#991B1B]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari produk"
              className="rounded-full p-1.5 text-red-50 transition-colors hover:bg-[#991B1B]"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <Link
            href="/login"
            title={
              customer
                ? `Masuk sebagai ${customer.nama_tampilan}`
                : "Masuk Pelanggan (Demo)"
            }
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-amber-500"
          >
            <User className="h-3.5 w-3.5" />
            <span>{firstName ? `Hai, ${firstName}` : "Masuk"}</span>
          </Link>

          <Link
            href="/keranjang"
            aria-label="Keranjang Belanja"
            className="relative rounded-full p-1.5 text-red-50 transition-colors hover:bg-[#991B1B]"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-extrabold text-[#1C1917]">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            href="/admin"
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-amber-500"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin
          </Link>
        </div>
      </div>

      {/* Mobile: Full-width crimson bar with centered logo */}
      <div className="flex items-center justify-between rounded-b-2xl bg-[#B91C1C] px-4 py-2.5 text-white shadow-sm md:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Buka menu navigasi"
          className="rounded-lg p-1.5 text-white hover:bg-[#991B1B]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" className="flex items-center gap-2">
          <BrandLogo size="sm" />
          <span
            className="text-base font-bold"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Kedai Anissul
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/keranjang"
            aria-label="Keranjang Belanja"
            className="relative rounded-lg p-1.5 text-white hover:bg-[#991B1B]"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-extrabold text-[#1C1917]">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/login"
            aria-label="Akun Pelanggan"
            className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[11px] font-semibold text-white"
          >
            <User className="h-3.5 w-3.5" />
            {firstName ? firstName : ""}
          </Link>
          <Link
            href="/admin"
            aria-label="Panel Admin"
            className="rounded-lg p-1.5 text-white hover:bg-[#991B1B]"
          >
            <ShieldCheck className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {open && (
        <div className="border-b border-[#E7E0D8] bg-white px-4 py-3 md:hidden">
          <form onSubmit={handleSearchSubmit} className="mb-3 flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari seblak instan..."
              className="flex-1 rounded-full border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2 text-xs text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white"
            >
              Cari
            </button>
          </form>
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-red-50 text-[#B91C1C] font-semibold"
                      : "text-[#57534E]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
