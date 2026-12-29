"use client";

import { useState } from "react";
import { ChefHat, ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/reviews";

export default function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? "");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="border-b border-[#E7E0D8] pb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
          Panduan Pelanggan
        </span>
        <h1
          className="mt-1 text-3xl font-bold text-[#1C1917]"
          style={{ fontFamily: "var(--font-playfair), serif" }}
        >
          FAQ &amp; Cara Penyajian Seblak Instan
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Jawaban atas pertanyaan umum seputar cara memasak, takaran air, masa
          simpan, hingga pemesanan melalui marketplace.
        </p>
      </div>

      {/* Panduan Memasak Cepat */}
      <div className="mt-8 rounded-3xl border border-[#E7E0D8] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-[#B91C1C]">
          <ChefHat className="h-5 w-5" />
          <h2 className="text-lg font-bold text-[#1C1917]">
            4 Langkah Mudah Menyajikan Seblak Kedai Anissul
          </h2>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Didihkan Air",
              desc: "Siapkan 250–300 ml air di panci hingga mendidih sempurna.",
            },
            {
              step: "02",
              title: "Rebus Kerupuk",
              desc: "Masukkan kerupuk, makaroni, atau topping vakum selama 3–4 menit.",
            },
            {
              step: "03",
              title: "Campur Bumbu",
              desc: "Tuang bumbu basah kencur dan atur cabai bubuk sesuai level pedas.",
            },
            {
              step: "04",
              title: "Sajikan Hangat",
              desc: "Tambahkan cuanki & pilus cikur, aduk rata, dan siap dinikmati.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#F2ECE4] bg-[#FAF7F2] p-4"
            >
              <span className="text-xs font-bold text-[#B91C1C]">
                LANGKAH {item.step}
              </span>
              <h3 className="mt-1 font-semibold text-[#1C1917]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Accordion FAQ */}
      <div className="mt-8 space-y-3">
        {FAQ_ITEMS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="overflow-hidden rounded-2xl border border-[#E7E0D8] bg-white"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? "" : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4 shrink-0 text-[#B91C1C]" />
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                      {faq.kategori}
                    </span>
                    <span className="text-sm font-semibold text-[#1C1917]">
                      {faq.pertanyaan}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-stone-400 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#F2ECE4] bg-[#FAF7F2]/60 px-5 py-4 text-sm leading-relaxed text-[#57534E]">
                  {faq.jawaban}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
