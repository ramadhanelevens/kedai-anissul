# AGENTS.md — Kedai Anissul Workspace Rules

## 1. Workflow Terstruktur (`superpowers`)
Setiap fitur atau perubahan wajib mengikuti alur:
1. **brainstorming** — Pahami requirement di `docs/SPECS.md` & desain arsitektur/UI sebelum menulis kode.
2. **writing-plans** — Susun/perbarui rencana implementasi di `docs/IMPLEMENTATION_PLAN.md` sebelum eksekusi.
3. **executing-plans** — Eksekusi rencana bertahap secara disiplin; jaga fungsi tetap kecil, modular, tanpa duplikasi.
4. **verification-before-completion** — Jalankan `rtk npm run lint`, type-check, dan `rtk npm run build` serta verifikasi visual/fungsional sebelum menyatakan selesai.

## 2. Gaya Komunikasi (`caveman`)
- Ultra-ringkas, langsung ke inti, tanpa basa-basi atau pengulangan.
- Hemat token output: gunakan poin/tabel padat, kode minimal yang presisi (`surgical-patch`).
- Bahasa Indonesia/teknis yang jelas; tidak perlu mengulang isi file yang baru ditulis.

## 3. Eksekusi Terminal via RTK
- Prioritaskan prefix `rtk` untuk perintah terminal (`rtk git status`, `rtk npm run build`, `rtk npm run lint`, `rtk npx ...`) untuk menghemat token output.

## 4. Arsitektur & Desain Aplikasi
- **100% Penyimpanan Lokal:** Gunakan `mock data` TypeScript (`src/data/`) + `localStorage` (`src/hooks/`). Dilarang menggunakan database eksternal, cloud backend, atau API eksternal.
- **Referensi Visual Etalase:** Bersih, rapi, terstruktur, dan menggugah selera (*appetizing*) seperti etalase produk Kartika Sari (`https://www.kartikasari.com/id/products/`), bebas UI generik (*anti-slop*).
- **Sumber Kebenaran:** Seluruh halaman, alur pengguna/admin, aturan bisnis, dan entitas data wajib mengacu penuh pada `docs/SPECS.md` dan `docs/IMPLEMENTATION_PLAN.md`.
- **Skill Lokal:** Gunakan 20 skill terpilih di `.agent/skills/` sesuai konteks (UI/UX, animasi, audit kode, debugging, TDD).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
