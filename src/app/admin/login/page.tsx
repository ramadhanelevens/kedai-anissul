"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { DEMO_ADMIN_CREDENTIALS } from "@/data/admin";

export default function AdminLoginPage() {
  const router = useRouter();
  const { session, isReady, login } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && session) {
      router.replace("/admin");
    }
  }, [isReady, router, session]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? "Login gagal.");
      return;
    }
    router.replace("/admin");
  };

  const fillDemoAccount = (role: "admin" | "pemilik") => {
    if (role === "admin") {
      setEmail(DEMO_ADMIN_CREDENTIALS.email);
      setPassword(DEMO_ADMIN_CREDENTIALS.password);
    } else {
      setEmail("pemilik@kedaianissul.id");
      setPassword("pemilik123");
    }
    setError("");
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:py-16">
      <div className="rounded-3xl border border-[#E7E0D8] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B91C1C] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h1
              className="text-xl font-bold text-[#1C1917]"
              style={{ fontFamily: "var(--font-playfair), serif" }}
            >
              Login Panel Admin
            </h1>
            <p className="text-xs text-[#57534E]">
              Akses operasional Kedai Anissul (100% lokal)
            </p>
          </div>
        </div>

        {/* Demo Account Hint Box */}
        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
            <Sparkles className="h-3.5 w-3.5" />
            Akun Demo Pengujian
          </div>
          <p className="mt-1 text-xs text-amber-800">
            Admin Toko:{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono">
              admin@kedaianissul.id
            </code>{" "}
            /{" "}
            <code className="rounded bg-white px-1.5 py-0.5 font-mono">
              admin123
            </code>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fillDemoAccount("admin")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-950"
            >
              <KeyRound className="h-3.5 w-3.5" />
              Isi Akun Demo (Admin)
            </button>
            <button
              type="button"
              onClick={() => fillDemoAccount("pemilik")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              Isi Akun Pemilik
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Email Admin
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@kedaianissul.id"
              className="mt-1.5 w-full rounded-xl border border-[#E7E0D8] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#B91C1C] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              Kata Sandi
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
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
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#991B1B]"
          >
            <Lock className="h-4 w-4" />
            Masuk ke Panel Admin
          </button>
        </form>
      </div>
    </div>
  );
}
