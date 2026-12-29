import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-[#E7E0D8] bg-white text-[#57534E]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4 sm:px-6">
        <div>
          <div className="flex items-center gap-2.5 text-[#1C1917]">
            <BrandLogo size="md" />
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Kedai Anissul
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Seblak instan kemasan pouch khas Bandung dengan bumbu kencur segar,
            informasi komposisi tervalidasi, dan pengemasan higienis.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#1C1917]">Navigasi</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-[#B91C1C]">
                Beranda
              </Link>
            </li>
            <li>
              <Link href="/katalog" className="hover:text-[#B91C1C]">
                Katalog Seblak Instan
              </Link>
            </li>
            <li>
              <Link href="/tentang" className="hover:text-[#B91C1C]">
                Tentang Kedai Anissul
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[#B91C1C]">
                FAQ & Cara Penyajian
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#1C1917]">
            Belanja Langsung
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/katalog" className="hover:text-[#B91C1C]">
                Pilih Varian Seblak
              </Link>
            </li>
            <li>
              <Link href="/keranjang" className="hover:text-[#B91C1C]">
                Keranjang Belanja
              </Link>
            </li>
            <li>
              <Link href="/checkout" className="hover:text-[#B91C1C]">
                Checkout Pesanan
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#B91C1C]">
                Akun Pelanggan
              </Link>
            </li>
          </ul>
          <p className="mt-3 text-xs text-stone-400">
            Pemesanan langsung dari website Kedai Anissul dengan pilihan kurir &amp;
            metode pembayaran fleksibel.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-[#1C1917]">Kontak Toko</h4>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
              <span>Bandung, Jawa Barat (Pengiriman Nasional)</span>
            </li>
            <li className="flex items-start gap-2">
              <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
              <Link href="/kontak" className="hover:text-[#B91C1C]">
                Hubungi Admin & Bantuan Tautan
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F2ECE4] bg-[#FAF7F2] py-4 text-center text-xs text-stone-500">
        © 2026 Kedai Anissul. Etalase Produk Resmi & Sistem Operasional Lokal.
      </div>
    </footer>
  );
}
