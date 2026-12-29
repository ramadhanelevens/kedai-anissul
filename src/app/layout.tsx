import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "Kedai Anissul — Seblak Instan Kemasan Khas Bandung",
  description:
    "Etalase resmi Kedai Anissul. Seblak instan kemasan pouch higienis dengan racikan kencur otentik, info komposisi lengkap, dan pemesanan aman via marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1917]">
        <Suspense
          fallback={
            <header className="h-16 border-b border-[#E7E0D8] bg-white" />
          }
        >
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
