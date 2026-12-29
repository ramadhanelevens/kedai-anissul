import { Admin } from "@/types";

/**
 * Simulasi hash lokal deterministik untuk demo 100% client-side.
 * Password demo:
 * - admin@kedaianissul.id -> admin123
 * - pemilik@kedaianissul.id -> pemilik123
 */
export function simpleLocalHash(raw: string): string {
  let hash = 5381;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash * 33) ^ raw.charCodeAt(i);
  }
  return `local_sha_${(hash >>> 0).toString(16)}`;
}

export const DEMO_ADMIN_CREDENTIALS = {
  email: "admin@kedaianissul.id",
  password: "admin123",
};

export const SEED_ADMINS: Admin[] = [
  {
    admin_id: 1,
    nama: "Anis Sulastri (Admin Toko)",
    email: "admin@kedaianissul.id",
    password_hash: simpleLocalHash("admin123"),
    role: "ADMIN_TOKO",
    status: "AKTIF",
    created_at: "2026-12-01T08:00:00+07:00",
  },
  {
    admin_id: 2,
    nama: "Pemilik Kedai Anissul",
    email: "pemilik@kedaianissul.id",
    password_hash: simpleLocalHash("pemilik123"),
    role: "PEMILIK",
    status: "AKTIF",
    created_at: "2026-12-01T08:00:00+07:00",
  },
];
