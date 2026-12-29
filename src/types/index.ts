export type StatusAktif = "AKTIF" | "NONAKTIF";

export interface Admin {
  admin_id: number;
  nama: string;
  email: string;
  password_hash: string;
  role: "PEMILIK" | "ADMIN_TOKO";
  status: StatusAktif;
  created_at: string;
}

export interface Kategori {
  kategori_id: number;
  nama_kategori: string;
  deskripsi: string;
}

export interface Produk {
  produk_id: number;
  kategori_id: number;
  nama_produk: string;
  slug: string;
  deskripsi: string;
  komposisi: string;
  peringatan_alergen: string;
  isi_paket: string;
  berat_gram: number;
  petunjuk_saji: string;
  informasi_simpan: string;
  is_unggulan: boolean;
  status: StatusAktif;
  created_at: string;
  updated_at: string;
}

export interface VarianProduk {
  varian_id: number;
  produk_id: number;
  nama_varian: string;
  level_pedas: "Original" | "Sedang" | "Pedas" | "Extra Pedas";
  harga: number;
  sku: string;
  stok: number;
  berat_tambahan_gram: number;
  status: StatusAktif;
}

export interface FotoProduk {
  foto_id: number;
  produk_id: number;
  url_foto: string;
  alt_text: string;
  urutan: number;
  is_utama: boolean;
}

export interface Marketplace {
  marketplace_id: number;
  nama_platform: string;
  nama_toko: string;
  url_toko: string;
  status: StatusAktif;
}

export interface TautanMarketplace {
  tautan_id: number;
  marketplace_id: number;
  produk_id: number;
  varian_id: number | null;
  url_produk: string;
  tanggal_verifikasi: string;
  status: StatusAktif;
}

export interface Pelanggan {
  pelanggan_id: number;
  nama_tampilan: string;
  kontak_opsional: string | null;
  created_at: string;
}

export type StatusPesanan =
  | "BARU"
  | "DIPROSES"
  | "DIKIRIM"
  | "SELESAI"
  | "BATAL";

export interface Pesanan {
  pesanan_id: number;
  marketplace_id: number;
  pelanggan_id: number | null;
  nomor_pesanan_marketplace: string;
  tanggal_pesanan: string;
  status_pesanan: StatusPesanan;
  total_produk: number;
  biaya_pengiriman: number;
  diskon: number;
  total_bayar: number;
  catatan: string;
  alamat_pengiriman?: string;
  kurir?: string;
  metode_pembayaran?: string;
}

export interface CartItem {
  varian_id: number;
  produk_id: number;
  qty: number;
}

export interface DetailPesanan {
  detail_id: number;
  pesanan_id: number;
  varian_id: number;
  nama_produk_snapshot: string;
  harga_satuan: number;
  jumlah: number;
  subtotal: number;
}

export type JenisPerubahanStok =
  | "MASUK"
  | "KELUAR"
  | "PENYESUAIAN"
  | "RETUR";

export interface RiwayatStok {
  stok_id: number;
  varian_id: number;
  admin_id: number;
  waktu: string;
  jenis_perubahan: JenisPerubahanStok;
  jumlah_perubahan: number;
  stok_setelah: number;
  alasan: string;
}

export interface Ulasan {
  ulasan_id: number;
  produk_id: number;
  marketplace_id: number;
  nama_pengulas: string;
  rating: number;
  isi_ulasan: string;
  tanggal_ulasan: string;
  sumber_url: string;
}

export interface LocalStoreState {
  admins: Admin[];
  kategori: Kategori[];
  produk: Produk[];
  varian: VarianProduk[];
  foto: FotoProduk[];
  marketplace: Marketplace[];
  tautanMarketplace: TautanMarketplace[];
  pelanggan: Pelanggan[];
  pesanan: Pesanan[];
  detailPesanan: DetailPesanan[];
  riwayatStok: RiwayatStok[];
  ulasan: Ulasan[];
  cart: CartItem[];
}
