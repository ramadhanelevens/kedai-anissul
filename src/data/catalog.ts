import { FotoProduk, Kategori, Produk, VarianProduk } from "@/types";

export const SEED_KATEGORI: Kategori[] = [
  {
    kategori_id: 1,
    nama_kategori: "Seblak Klasik",
    deskripsi:
      "Varian seblak instan otentik khas Bandung dengan aroma kencur kuat dan kerupuk kenyal.",
  },
  {
    kategori_id: 2,
    nama_kategori: "Seblak Spesial Daging",
    deskripsi:
      "Seblak instan dengan topping protein pilihan seperti tulang rangu sapi dan ceker empuk.",
  },
  {
    kategori_id: 3,
    nama_kategori: "Seblak Seafood",
    deskripsi:
      "Perpaduan kuah rempah kencur pedas dengan isian olahan seafood gurih.",
  },
  {
    kategori_id: 4,
    nama_kategori: "Paket Hemat & Bundling",
    deskripsi:
      "Paket isi beberapa pouch seblak instan untuk stok keluarga, kos, atau oleh-oleh.",
  },
];

export const SEED_PRODUK: Produk[] = [
  {
    produk_id: 1,
    kategori_id: 1,
    nama_produk: "Seblak Instan Original Bandung",
    slug: "seblak-instan-original-bandung",
    deskripsi:
      "Seblak instan kemasan pouch dengan racikan bumbu kencur segar, bawang putih, dan cabai pilihan khas Bandung. Praktis dimasak 5 menit dengan tekstur kerupuk yang kenyal.",
    komposisi:
      "Kerupuk aci, kerupuk mie, makaroni, siomay kering, cuanki lidah, bawang putih, kencur segar, cabai merah, garam, gula, minyak nabati, kaldu jamur.",
    peringatan_alergen:
      "Mengandung tepung terigu (gluten) dan olahan ikan pada cuanki/siomay kering.",
    isi_paket:
      "Kerupuk seblak, makaroni, 2 cuanki lidah, 3 siomay mini, bumbu basah kencur, cabai bubuk, jeruk limau kering.",
    berat_gram: 165,
    petunjuk_saji:
      "1. Didihkan 250 ml air. 2. Masukkan kerupuk dan makaroni, rebus 3–4 menit hingga lunak. 3. Masukkan bumbu basah, cabai bubuk sesuai selera, cuanki, dan siomay. 4. Masak 1 menit lalu sajikan hangat.",
    informasi_simpan:
      "Simpan di tempat sejuk dan kering, hindari sinar matahari langsung. Masa simpan: 3 bulan dalam kondisi tersegel.",
    is_unggulan: true,
    status: "AKTIF",
    created_at: "2026-12-01T09:00:00+07:00",
    updated_at: "2026-12-15T10:00:00+07:00",
  },
  {
    produk_id: 2,
    kategori_id: 2,
    nama_produk: "Seblak Tulang Rangu Spesial",
    slug: "seblak-tulang-rangu-spesial",
    deskripsi:
      "Sensasi seblak kuah pedas gurih berpadu dengan tulang rangu sapi muda yang renyah dan gurih. Dikemas vakum higienis untuk menjaga kualitas rasa.",
    komposisi:
      "Tulang rangu sapi (kemasan vakum), kerupuk oranye, mie kuning kering, cuanki tahu, siomay mini, bumbu kencur rempah, cabai rawit kering, garam, penyedap rasa sapi.",
    peringatan_alergen:
      "Mengandung gluten (terigu), olahan ikan pada cuanki, dan produk turunan daging sapi.",
    isi_paket:
      "1 pack tulang rangu vakum, kerupuk oranye, mie kering, 2 cuanki tahu, 4 siomay mini, bumbu rempah basah, cabai bubuk.",
    berat_gram: 210,
    petunjuk_saji:
      "1. Rebus 300 ml air hingga mendidih. 2. Masukkan tulang rangu vakum dan kerupuk selama 4 menit. 3. Tambahkan mie, bumbu basah, dan cabai bubuk. 4. Masukkan cuanki sesaat sebelum diangkat.",
    informasi_simpan:
      "Suhu ruang tahan 14 hari; di dalam kulkas tahan 1 bulan; di freezer tahan hingga 2 bulan.",
    is_unggulan: true,
    status: "AKTIF",
    created_at: "2026-12-01T09:15:00+07:00",
    updated_at: "2026-12-15T10:00:00+07:00",
  },
  {
    produk_id: 3,
    kategori_id: 3,
    nama_produk: "Seblak Seafood Komplit",
    slug: "seblak-seafood-komplit",
    deskripsi:
      "Perpaduan isian olahan seafood premium (chikuwa, dumpling keju, crab stick) dengan kuah seblak kencur pedas yang kaya rempah dan menyegarkan.",
    komposisi:
      "Olahan ikan & udang (chikuwa, dumpling keju, crab stick), kerupuk warna, makaroni, pilus cikur, bumbu seblak kencur, cabai merah kering, minyak bawang.",
    peringatan_alergen:
      "Mengandung ikan, krustasea (udang), susu (pada keju dumpling), kedelai, dan gluten.",
    isi_paket:
      "Pack seafood vakum (chikuwa, dumpling keju, crab stick), kerupuk, makaroni, pilus cikur, bumbu basah, cabai bubuk.",
    berat_gram: 225,
    petunjuk_saji:
      "1. Didihkan 300 ml air. 2. Masukkan kerupuk dan makaroni selama 3 menit. 3. Masukkan topping seafood vakum dan bumbu basah, rebus 2 menit. 4. Tuang ke mangkuk, taburi pilus cikur.",
    informasi_simpan:
      "Suhu ruang maksimal 10 hari; simpan di freezer untuk daya tahan hingga 2 bulan.",
    is_unggulan: true,
    status: "AKTIF",
    created_at: "2026-12-02T10:00:00+07:00",
    updated_at: "2026-12-15T10:00:00+07:00",
  },
  {
    produk_id: 4,
    kategori_id: 2,
    nama_produk: "Seblak Ceker & Baso Aci",
    slug: "seblak-ceker-baso-aci",
    deskripsi:
      "Kombinasi favorit ceker ayam berbumbu empuk dan baso aci kenyal dalam satu pouch seblak instan. Kuah gurih kencur dengan perasan jeruk limau.",
    komposisi:
      "Ceker ayam tanpa tulang (vakum), baso aci tepung tapioka, kerupuk mawar, cuanki lidah, sukro cikur, bawang putih, kencur, cabai, garam.",
    peringatan_alergen:
      "Mengandung gluten dan olahan ikan pada cuanki. Bebas pengawet sintetis.",
    isi_paket:
      "Ceker empuk vakum, 5 butir baso aci, kerupuk mawar, 2 cuanki lidah, sukro cikur, bumbu basah, cabai bubuk.",
    berat_gram: 230,
    petunjuk_saji:
      "1. Rebus 300 ml air. 2. Masukkan kerupuk, baso aci, dan ceker vakum selama 4–5 menit. 3. Campurkan bumbu basah dan cabai. 4. Sajikan dengan cuanki lidah dan sukro cikur.",
    informasi_simpan:
      "Suhu ruang tahan 10–14 hari; simpan di freezer agar tahan hingga 2 bulan.",
    is_unggulan: false,
    status: "AKTIF",
    created_at: "2026-12-03T11:00:00+07:00",
    updated_at: "2026-12-15T10:00:00+07:00",
  },
  {
    produk_id: 5,
    kategori_id: 4,
    nama_produk: "Paket Bundling 3 Pouch Favorit",
    slug: "paket-bundling-3-pouch-favorit",
    deskripsi:
      "Paket hemat berisi 3 pouch varian terlaris Kedai Anissul (Original Bandung, Tulang Rangu, dan Seafood Komplit) dalam kemasan pouch praktis.",
    komposisi:
      "Gabungan komposisi masing-masing varian: Original Bandung (165g), Tulang Rangu (210g), dan Seafood Komplit (225g).",
    peringatan_alergen:
      "Mengandung gluten, olahan ikan, udang, dan susu (pada varian seafood).",
    isi_paket:
      "1x Seblak Original Bandung, 1x Seblak Tulang Rangu Spesial, 1x Seblak Seafood Komplit.",
    berat_gram: 600,
    petunjuk_saji:
      "Ikuti petunjuk penyajian pada masing-masing kemasan pouch di dalam paket.",
    informasi_simpan:
      "Segera simpan varian vakum basah (Tulang Rangu & Seafood) di kulkas/freezer bila tidak langsung dimasak dalam 10 hari.",
    is_unggulan: true,
    status: "AKTIF",
    created_at: "2026-12-04T09:30:00+07:00",
    updated_at: "2026-12-15T10:00:00+07:00",
  },
];

export const SEED_VARIAN: VarianProduk[] = [
  {
    varian_id: 1,
    produk_id: 1,
    nama_varian: "Original Gurih (Tidak Pedas)",
    level_pedas: "Original",
    harga: 17000,
    sku: "KA-ORI-01",
    stok: 40,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
  {
    varian_id: 2,
    produk_id: 1,
    nama_varian: "Pedas Pas (Level 2)",
    level_pedas: "Pedas",
    harga: 18000,
    sku: "KA-ORI-02",
    stok: 33,
    berat_tambahan_gram: 5,
    status: "AKTIF",
  },
  {
    varian_id: 3,
    produk_id: 1,
    nama_varian: "Extra Pedas Nendang (Level 4)",
    level_pedas: "Extra Pedas",
    harga: 19000,
    sku: "KA-ORI-03",
    stok: 18,
    berat_tambahan_gram: 10,
    status: "AKTIF",
  },
  {
    varian_id: 4,
    produk_id: 2,
    nama_varian: "Tulang Rangu — Pedas",
    level_pedas: "Pedas",
    harga: 20000,
    sku: "KA-TRG-01",
    stok: 24,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
  {
    varian_id: 5,
    produk_id: 2,
    nama_varian: "Tulang Rangu — Extra Pedas",
    level_pedas: "Extra Pedas",
    harga: 21000,
    sku: "KA-TRG-02",
    stok: 12,
    berat_tambahan_gram: 10,
    status: "AKTIF",
  },
  {
    varian_id: 6,
    produk_id: 3,
    nama_varian: "Seafood Komplit — Pedas",
    level_pedas: "Pedas",
    harga: 26000,
    sku: "KA-SFD-01",
    stok: 19,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
  {
    varian_id: 7,
    produk_id: 3,
    nama_varian: "Seafood Komplit — Sedang",
    level_pedas: "Sedang",
    harga: 25000,
    sku: "KA-SFD-02",
    stok: 15,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
  {
    varian_id: 8,
    produk_id: 4,
    nama_varian: "Ceker & Baso Aci — Extra Pedas",
    level_pedas: "Extra Pedas",
    harga: 23000,
    sku: "KA-CKR-01",
    stok: 8,
    berat_tambahan_gram: 10,
    status: "AKTIF",
  },
  {
    varian_id: 9,
    produk_id: 4,
    nama_varian: "Ceker & Baso Aci — Sedang",
    level_pedas: "Sedang",
    harga: 22000,
    sku: "KA-CKR-02",
    stok: 0,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
  {
    varian_id: 10,
    produk_id: 5,
    nama_varian: "Bundling 3 Pouch — Mix Pedas",
    level_pedas: "Pedas",
    harga: 59000,
    sku: "KA-BND-01",
    stok: 14,
    berat_tambahan_gram: 0,
    status: "AKTIF",
  },
];

export const SEED_FOTO: FotoProduk[] = [
  {
    foto_id: 1,
    produk_id: 1,
    url_foto: "/images/products/seblak-original-bandung.jpg",
    alt_text: "Seblak Instan Original Bandung kuah merah pedas dengan topping lengkap",
    urutan: 1,
    is_utama: true,
  },
  {
    foto_id: 2,
    produk_id: 1,
    url_foto: "/images/products/seblak-instan-pouch.jpg",
    alt_text: "Kemasan standing pouch Seblak Instan Kedai Anissul",
    urutan: 2,
    is_utama: false,
  },
  {
    foto_id: 3,
    produk_id: 2,
    url_foto: "/images/products/seblak-tulang-rangu.jpg",
    alt_text: "Seblak Tulang Rangu Spesial Kedai Anissul dengan bumbu cabai pedas",
    urutan: 1,
    is_utama: true,
  },
  {
    foto_id: 4,
    produk_id: 3,
    url_foto: "/images/products/seblak-seafood-komplit.jpg",
    alt_text: "Seblak Seafood Komplit dengan udang, cumi, dan crab stick",
    urutan: 1,
    is_utama: true,
  },
  {
    foto_id: 5,
    produk_id: 3,
    url_foto: "/images/products/seblak-seafood-dumpling.jpg",
    alt_text: "Seblak Seafood dengan topping dumpling keju dan chikuwa",
    urutan: 2,
    is_utama: false,
  },
  {
    foto_id: 6,
    produk_id: 4,
    url_foto: "/images/products/seblak-kerupuk-cilok.jpg",
    alt_text: "Seblak Ceker dan Baso Aci kuah kencur dengan jeruk limau",
    urutan: 1,
    is_utama: true,
  },
  {
    foto_id: 7,
    produk_id: 5,
    url_foto: "/images/products/seblak-instan-pouch.jpg",
    alt_text: "Paket Bundling 3 Pouch Favorit Seblak Instan Kedai Anissul",
    urutan: 1,
    is_utama: true,
  },
];
