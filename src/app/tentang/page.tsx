import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, ShieldCheck } from "lucide-react";

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="md:col-span-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
            Tentang Kami
          </span>
          <h1
            className="mt-2 text-3xl font-bold text-[#1C1917] sm:text-4xl"
            style={{ fontFamily: "var(--font-playfair), serif" }}
          >
            Cerita Rasa dari Dapur Kedai Anissul
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Kedai Anissul hadir untuk membawa cita rasa seblak khas Bandung yang
            otentik dalam format kemasan instan modern. Setiap pouch diracik
            menggunakan kencur segar, bawang putih pilihan, serta kerupuk dan
            topping berkualitas yang dikemas rapat secara higienis.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Kami berkomitmen pada transparansi informasi pangan: seluruh varian
            mencantumkan berat bersih terukur, komposisi lengkap, peringatan
            alergen, serta petunjuk penyajian dan masa simpan yang tervalidasi.
          </p>
          <Link
            href="/katalog"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#991B1B]"
          >
            Jelajahi Produk Kami
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E7E0D8] bg-white p-2 shadow-sm">
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/products/seblak-instan-pouch.jpg"
                alt="Kemasan standing pouch seblak instan Kedai Anissul"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-6">
          <Award className="h-6 w-6 text-[#B91C1C]" />
          <h2 className="mt-3 font-semibold text-[#1C1917]">
            Racikan Kencur Otentik
          </h2>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Menggunakan bumbu basah racikan sendiri agar aroma kencur dan gurihnya
            kuah tetap terasa segar saat diseduh di rumah.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-6">
          <ShieldCheck className="h-6 w-6 text-[#B91C1C]" />
          <h2 className="mt-3 font-semibold text-[#1C1917]">
            Kemasan Aman &amp; Rapat
          </h2>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Menggunakan standing pouch food-grade dan plastik vakum untuk
            topping daging/seafood agar aman dikirim ke seluruh Indonesia.
          </p>
        </div>
        <div className="rounded-2xl border border-[#E7E0D8] bg-white p-6">
          <CheckCircle2 className="h-6 w-6 text-[#B91C1C]" />
          <h2 className="mt-3 font-semibold text-[#1C1917]">
            Pemesanan Langsung di Website
          </h2>
          <p className="mt-1.5 text-sm text-[#57534E]">
            Pelanggan dapat memilih varian, mengatur keranjang, memilih kurir &amp;
            pembayaran, lalu langsung checkout di website Kedai Anissul.
          </p>
        </div>
      </div>
    </div>
  );
}
