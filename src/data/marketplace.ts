import { Marketplace, TautanMarketplace } from "@/types";

export const SEED_MARKETPLACE: Marketplace[] = [
  {
    marketplace_id: 1,
    nama_platform: "Shopee",
    nama_toko: "Kedai Anissul Official",
    url_toko: "https://shopee.co.id/kedaianissul.official",
    status: "AKTIF",
  },
  {
    marketplace_id: 2,
    nama_platform: "Tokopedia",
    nama_toko: "Kedai Anissul Store",
    url_toko: "https://www.tokopedia.com/kedaianissul",
    status: "AKTIF",
  },
  {
    marketplace_id: 3,
    nama_platform: "Website Resmi",
    nama_toko: "Kedai Anissul Web Store",
    url_toko: "/katalog",
    status: "AKTIF",
  },
];

export const SEED_TAUTAN_MARKETPLACE: TautanMarketplace[] = [
  {
    tautan_id: 1,
    marketplace_id: 1,
    produk_id: 1,
    varian_id: null,
    url_produk: "https://shopee.co.id/kedaianissul.official",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
  {
    tautan_id: 2,
    marketplace_id: 2,
    produk_id: 1,
    varian_id: null,
    url_produk: "https://www.tokopedia.com/kedaianissul",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
  {
    tautan_id: 3,
    marketplace_id: 1,
    produk_id: 2,
    varian_id: null,
    url_produk: "https://shopee.co.id/kedaianissul.official",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
  {
    tautan_id: 4,
    marketplace_id: 1,
    produk_id: 3,
    varian_id: null,
    url_produk: "https://shopee.co.id/kedaianissul.official",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
  {
    tautan_id: 5,
    marketplace_id: 1,
    produk_id: 4,
    varian_id: null,
    url_produk: "https://shopee.co.id/kedaianissul.official",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
  {
    tautan_id: 6,
    marketplace_id: 1,
    produk_id: 5,
    varian_id: null,
    url_produk: "https://shopee.co.id/kedaianissul.official",
    tanggal_verifikasi: "2026-12-15",
    status: "AKTIF",
  },
];
