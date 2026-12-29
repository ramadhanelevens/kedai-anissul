# IMPLEMENTATION_PLAN.md — Kedai Anissul

Dokumen rencana implementasi aplikasi web **Kedai Anissul** berdasarkan [SPECS.md](file:///c:/Users/User/Documents/kedai-anissul/docs/SPECS.md) (BRD, PRD, ERD v1.0).

---

## 1. Arsitektur & Stack Teknis (100% Lokal)

- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Ikon:** `lucide-react`
- **Penyimpanan Data (100% Lokal):**
  - **Seed / Mock Data:** `src/data/*.ts` (data awal lengkap sesuai entitas ERD).
  - **Persistensi Browser:** `localStorage` melalui custom hook `src/hooks/useLocalStore.ts` (tanpa database eksternal, tanpa cloud API, tanpa penyimpanan data kartu/pembayaran pelanggan sesuai AC-07).
  - **Reset Data:** Tombol opsional di panel admin untuk mengembalikan data `localStorage` ke seed awal.
- **Referensi Desain Etalase:**
  - Terinspirasi kebersihan, struktur kategori, dan tampilan *appetizing* **Kartika Sari** (`https://www.kartikasari.com/id/products/`).
  - Palet hangat kuliner Nusantara: latar *warm ivory* (`#FAF7F2`), permukaan kartu putih bersih (`#FFFFFF`), aksen merah cabai/terakota (`#B91C1C`), teks *warm charcoal* (`#1C1917`), badge level pedas & status stok yang jelas.
  - Aset foto lokal di `public/images/products/` (SVG/WebP food-styled visual yang rapi bila foto asli belum tersedia).

---

## 2. Pemetaan Entitas ERD -> Tipe TypeScript & Local Store

Seluruh 12 entitas dari `03_ERD_Kedai_Anissul.docx` dipetakan ke `src/types/index.ts` dan dikelola di `localStorage`:

| Entitas ERD | Interface TS | Atribut Kunci & Relasi | Lokasi Seed & Store |
| :--- | :--- | :--- | :--- |
| `ADMIN` | `Admin` | `admin_id` (PK), `nama`, `email` (UNIQUE), `password_hash`, `role`, `status`, `created_at` | `src/data/admin.ts` |
| `KATEGORI` | `Kategori` | `kategori_id` (PK), `nama_kategori`, `deskripsi` | `src/data/catalog.ts` |
| `PRODUK` | `Produk` | `produk_id` (PK), `kategori_id` (FK), `nama_produk`, `slug` (UNIQUE), `deskripsi`, `komposisi`, `berat_gram`, `petunjuk_saji`, `informasi_simpan`, `status`, `created_at`, `updated_at` | `src/data/catalog.ts` |
| `VARIAN_PRODUK` | `VarianProduk` | `varian_id` (PK), `produk_id` (FK), `nama_varian`, `level_pedas`, `harga`, `sku` (UNIQUE), `stok` (>=0), `berat_tambahan_gram`, `status` | `src/data/catalog.ts` |
| `FOTO_PRODUK` | `FotoProduk` | `foto_id` (PK), `produk_id` (FK), `url_foto`, `alt_text`, `urutan`, `is_utama` | `src/data/catalog.ts` |
| `MARKETPLACE` | `Marketplace` | `marketplace_id` (PK), `nama_platform`, `nama_toko`, `url_toko`, `status` | `src/data/marketplace.ts` |
| `TAUTAN_MARKETPLACE` | `TautanMarketplace` | `tautan_id` (PK), `marketplace_id` (FK), `produk_id` (FK), `varian_id` (FK, nullable), `url_produk`, `tanggal_verifikasi`, `status` | `src/data/marketplace.ts` |
| `PELANGGAN` | `Pelanggan` | `pelanggan_id` (PK), `nama_tampilan`, `kontak_opsional`, `created_at` | `src/data/orders.ts` |
| `PESANAN` | `Pesanan` | `pesanan_id` (PK), `marketplace_id` (FK), `pelanggan_id` (FK, nullable), `nomor_pesanan_marketplace` (UNIQUE), `tanggal_pesanan`, `status_pesanan`, `total_produk`, `biaya_pengiriman`, `diskon`, `total_bayar`, `catatan` | `src/data/orders.ts` |
| `DETAIL_PESANAN` | `DetailPesanan` | `detail_id` (PK), `pesanan_id` (FK), `varian_id` (FK), `nama_produk_snapshot`, `harga_satuan`, `jumlah`, `subtotal` | `src/data/orders.ts` |
| `RIWAYAT_STOK` | `RiwayatStok` | `stok_id` (PK), `varian_id` (FK), `admin_id` (FK), `waktu`, `jenis_perubahan` (`MASUK`\|`KELUAR`\|`PENYESUAIAN`\|`RETUR`), `jumlah_perubahan`, `stok_setelah`, `alasan` | `src/data/orders.ts` |
| `ULASAN` | `Ulasan` | `ulasan_id` (PK), `produk_id` (FK), `marketplace_id` (FK), `rating`, `isi_ulasan`, `tanggal_ulasan`, `sumber_url` | `src/data/reviews.ts` |

### Aturan Integritas Lokal (`src/hooks/useLocalStore.ts`)
- `sku` pada `VARIAN_PRODUK` dan `nomor_pesanan_marketplace` pada `PESANAN` divalidasi unik saat tambah/ubah.
- `stok` dan `jumlah` selalu bilangan bulat `>= 0`; harga/subtotal/total dalam Rupiah (`number`).
- Setiap perubahan stok melalui admin otomatis menulis record baru ke `RIWAYAT_STOK` dengan `admin_id` aktif.
- `DETAIL_PESANAN` menyimpan `nama_produk_snapshot` & `harga_satuan` saat pencatatan pesanan agar histori tidak berubah jika katalog diedit.

---

## 3. Pemetaan Halaman PRD (Sitemap) -> Rute App Router

| Rute | Halaman PRD | ID Fitur | Komponen & Perilaku Utama |
| :--- | :--- | :--- | :--- |
| `/` | **Beranda** | FR-01, FR-04, FR-09 | Hero Kedai Anissul, deskripsi singkat, strip kategori, grid produk unggulan (gaya Kartika Sari), jaminan informasi kemasan/halal/penyimpanan, ringkasan ulasan terverifikasi, CTA ke `/katalog` & toko marketplace. |
| `/katalog` | **Katalog Seblak Instan** | FR-02, FR-04 | Filter tab `KATEGORI`, search bar nama/varian, filter level pedas & ketersediaan stok, kartu produk menampilkan foto utama, rentang harga varian, badge stok habis/tersedia, dan link ke detail. |
| `/produk/[slug]` | **Detail Produk** | FR-03, FR-04, FR-09 | Galeri `FOTO_PRODUK`, pemilih `VARIAN_PRODUK` (level pedas, harga, SKU, stok, berat total), info terstruktur: Komposisi & Peringatan Alergen, Berat Bersih & Isi Paket, Petunjuk Penyajian, Penyimpanan & Masa Simpan, tombol **Beli di Marketplace** (`TAUTAN_MARKETPLACE`), serta daftar `ULASAN` terverifikasi. |
| `/tentang` | **Tentang Kedai Anissul** | BR-01, BR-07 | Identitas brand Kedai Anissul, cerita produk seblak instan kemasan, standar keamanan pangan & pengemasan. |
| `/faq` | **FAQ / Cara Penyajian** | FR-05 | Accordion pertanyaan umum (cara masak, daya tahan, pengiriman marketplace, retur/komplain, alergen) + panduan takaran air & langkah penyajian. |
| `/kontak` | **Kontak** | FR-05, AC-03 | Kanal pesan/kontak resmi Kedai Anissul & tautan toko resmi di marketplace (fallback jika tautan produk bermasalah). |
| `/admin/login` | **Autentikasi Admin** | AC-06 | Form login email & password terhadap `ADMIN` lokal (`password_hash` diverifikasi lokal); redirect ke `/admin` bila valid. |
| `/admin` | **Panel Admin & Operasional** | FR-06, FR-07, FR-08, AC-05 | Terlindungi guard sesi admin; berisi 5 tab operasional: **Ringkasan & Laporan** (omzet kotor, total pesanan, produk terlaris, stok menipis), **Produk & Varian** (CRUD produk/varian/foto/tautan), **Stok & Riwayat** (update stok + log `RIWAYAT_STOK`), **Pesanan Marketplace** (pencatatan & filter status pesanan + `DETAIL_PESANAN`), serta **Marketplace & Ulasan**. |

---

## 4. Struktur Folder Aplikasi (`src/`)

```text
src/
├── app/
│   ├── layout.tsx              # Root layout, font, Navbar & Footer
│   ├── globals.css             # Tailwind + token warna tema Kartika Sari-inspired
│   ├── page.tsx                # Beranda (/)
│   ├── katalog/page.tsx        # Katalog Produk (/katalog)
│   ├── produk/[slug]/page.tsx  # Detail Produk (/produk/[slug])
│   ├── tentang/page.tsx        # Tentang Kami (/tentang)
│   ├── faq/page.tsx            # FAQ & Cara Penyajian (/faq)
│   ├── kontak/page.tsx         # Kontak (/kontak)
│   └── admin/
│       ├── login/page.tsx      # Login Admin (/admin/login)
│       └── page.tsx            # Dashboard & Panel Admin (/admin)
├── components/
│   ├── layout/                 # Navbar, Footer, MobileDrawer
│   ├── storefront/             # ProductCard, CategoryTabs, SpiceBadge, MarketplaceButton, ReviewList
│   └── admin/                  # AdminGuard, ReportSummary, ProductManager, StockManager, OrderManager, MarketplaceReviewManager
├── data/
│   ├── admin.ts                # Seed ADMIN
│   ├── catalog.ts              # Seed KATEGORI, PRODUK, VARIAN_PRODUK, FOTO_PRODUK
│   ├── marketplace.ts          # Seed MARKETPLACE, TAUTAN_MARKETPLACE
│   ├── orders.ts               # Seed PELANGGAN, PESANAN, DETAIL_PESANAN, RIWAYAT_STOK
│   └── reviews.ts              # Seed ULASAN & FAQ statis
├── hooks/
│   ├── useLocalStore.ts        # State & CRUD terpersistensi ke localStorage + validasi integritas
│   └── useAdminAuth.ts         # Session login/logout admin lokal
└── types/
    └── index.ts                # Seluruh interface TypeScript entitas ERD
```

---

## 5. Kriteria Uji & Verifikasi (AC-01 s.d. AC-07)

1. **AC-01 (Responsif):** Seluruh halaman terbuka rapi di viewport mobile (375px) dan desktop (1280px+).
2. **AC-02 (Konsistensi Katalog):** Data katalog & detail produk sinkron dengan `localStorage` / seed yang dikelola admin.
3. **AC-03 (Tautan Marketplace):** Setiap tombol beli mengarah ke `url_produk` / `url_toko` terverifikasi (dibuka di tab baru `rel="noopener noreferrer"`).
4. **AC-04 (Info Kemasan):** Komposisi, alergen, berat bersih, masa simpan, dan petunjuk penyajian tampil jelas di detail produk.
5. **AC-05 (Admin Tanpa Edit Kode):** Admin dapat menambah/mengubah produk, varian, harga, stok, dan mencatat pesanan langsung dari `/admin`.
6. **AC-06 (Proteksi Admin):** `/admin` memblokir akses tanpa sesi login valid dan mengarahkan ke `/admin/login`.
7. **AC-07 (Privasi):** Tidak ada input/penyimpanan nomor kartu atau kredensial pembayaran pelanggan.
8. **Build & Lint:** `rtk npm run lint` dan `rtk npm run build` wajib lulus tanpa error.

---

## 6. Tahap Eksekusi Berikutnya (Setelah Review)

1. **Tahap 1 — Bootstrap Next.js & Aset:** Setup `package.json` (Next.js, TypeScript, Tailwind, `lucide-react`) dan aset visual `public/images/products/`.
2. **Tahap 2 — Data Layer:** Implementasi `src/types/index.ts`, `src/data/*.ts`, `src/hooks/useLocalStore.ts`, dan `src/hooks/useAdminAuth.ts`.
3. **Tahap 3 — Storefront Publik:** Layout, Beranda, Katalog, Detail Produk, Tentang, FAQ, Kontak.
4. **Tahap 4 — Panel Admin:** Login Admin & 5 tab operasional (Laporan, Produk/Varian, Stok/Riwayat, Pesanan, Marketplace/Ulasan).
5. **Tahap 5 — Verifikasi:** `rtk npm run lint`, `rtk npm run build`, serta pengecekan seluruh AC-01 s.d. AC-07.
