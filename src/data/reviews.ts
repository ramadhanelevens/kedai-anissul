import { Ulasan } from "@/types";

export const SEED_ULASAN: Ulasan[] = [
  {
    ulasan_id: 1,
    produk_id: 1,
    marketplace_id: 1,
    nama_pengulas: "Siti Rahmawati",
    rating: 5,
    isi_ulasan:
      "Bumbu kencurnya wangi banget, kerupuknya pas direbus kenyal tidak hancur. Praktis buat stok di kos!",
    tanggal_ulasan: "2026-12-11",
    sumber_url: "https://shopee.co.id/kedaianissul.official",
  },
  {
    ulasan_id: 2,
    produk_id: 2,
    marketplace_id: 1,
    nama_pengulas: "Dimas Nugroho",
    rating: 5,
    isi_ulasan:
      "Tulang rangunya melimpah dan masih renyah setelah dimasak. Pedasnya nendang tapi gurih.",
    tanggal_ulasan: "2026-12-13",
    sumber_url: "https://shopee.co.id/kedaianissul.official",
  },
  {
    ulasan_id: 3,
    produk_id: 3,
    marketplace_id: 2,
    nama_pengulas: "Ayu Lestari",
    rating: 5,
    isi_ulasan:
      "Isian seafoodnya lengkap (chikuwa, dumpling, crab stick). Kemasan pouch rapi dan rapat, aman kirim luar kota.",
    tanggal_ulasan: "2026-12-14",
    sumber_url: "https://www.tokopedia.com/kedaianissul",
  },
  {
    ulasan_id: 4,
    produk_id: 4,
    marketplace_id: 1,
    nama_pengulas: "Rizky Aditya",
    rating: 4,
    isi_ulasan:
      "Baso aci dan ceker vakumnya empuk. Extra pedasnya benar-benar pedas, cocok buat pecinta pedas.",
    tanggal_ulasan: "2026-12-15",
    sumber_url: "https://shopee.co.id/kedaianissul.official",
  },
];

export interface FaqItem {
  id: string;
  pertanyaan: string;
  jawaban: string;
  kategori: "Pemesanan" | "Penyajian" | "Penyimpanan" | "Pengiriman";
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    kategori: "Pemesanan",
    pertanyaan: "Bagaimana cara memesan seblak instan Kedai Anissul?",
    jawaban:
      "Pilih produk dan varian rasa di katalog Kedai Anissul, atur jumlah, lalu klik 'Tambah ke Keranjang' atau 'Beli Langsung'. Isi alamat pengiriman, pilih kurir & metode pembayaran di halaman checkout, dan pesananmu langsung tercatat.",
  },
  {
    id: "faq-2",
    kategori: "Penyajian",
    pertanyaan: "Berapa lama waktu memasak dan takaran air yang pas?",
    jawaban:
      "Didihkan 250–300 ml air (sekitar 1,5 gelas), masukkan kerupuk & topping kering selama 3–4 menit hingga lunak, lalu masukkan bumbu basah, cabai bubuk sesuai selera, dan topping instan. Aduk 1 menit dan sajikan hangat.",
  },
  {
    id: "faq-3",
    kategori: "Penyimpanan",
    pertanyaan: "Berapa lama masa simpan seblak instan kemasan pouch?",
    jawaban:
      "Varian kering bertahan hingga 3 bulan di suhu ruang sejuk dan kering. Varian dengan topping vakum basah (seperti tulang rangu atau ceker) bertahan 14 hari di suhu ruang atau hingga 2 bulan di dalam freezer.",
  },
  {
    id: "faq-4",
    kategori: "Pengiriman",
    pertanyaan: "Apakah aman dikirim ke luar kota?",
    jawaban:
      "Ya, setiap produk dikemas dalam standing pouch food-grade bersegel rapat dan dilapisi bubble wrap serta kardus saat pengiriman melalui kurir marketplace.",
  },
  {
    id: "faq-5",
    kategori: "Penyajian",
    pertanyaan: "Apakah ada informasi alergen pada produk?",
    jawaban:
      "Setiap halaman detail produk mencantumkan komposisi lengkap dan peringatan alergen (seperti udang/ikan pada varian seafood, kedelai pada kecap/bumbu, serta gluten pada tepung topping).",
  },
];
