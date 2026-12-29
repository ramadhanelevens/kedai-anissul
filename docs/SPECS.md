# 01. Business Requirements Document (BRD) - Kedai Anissul

BUSINESS REQUIREMENTS DOCUMENT (BRD)

Rancangan Bisnis Digital Seblak Instan Kedai Anissul

Kedai Anissul | Dokumen Perencanaan Sistem | Versi 1.0 | 16 Desember 2026

## Catatan Asumsi

Dokumen ini disusun dengan asumsi Kedai Anissul menjual seblak instan kemasan melalui satu marketplace (misalnya Shopee atau Tokopedia). Nama marketplace belum ditentukan, sehingga rancangan dibuat netral dan dapat disesuaikan dengan aturan platform yang dipilih. Sistem yang dirancang adalah sistem pendukung operasional toko dan katalog/landing page sederhana; transaksi resmi, pembayaran, serta pengiriman tetap diproses melalui marketplace.

## 1. Ringkasan Eksekutif

BRD ini menjelaskan kebutuhan bisnis Kedai Anissul untuk memasarkan dan menjual produk seblak instan kemasan melalui marketplace. Tujuan utama proyek adalah memperluas jangkauan pelanggan, mempermudah pengelolaan produk dan pesanan, serta meningkatkan keteraturan proses penjualan.

## 2. Latar Belakang

Penjualan makanan secara daring memberi peluang bagi usaha kuliner untuk menjangkau pelanggan di luar lingkungan sekitar. Kedai Anissul membutuhkan informasi produk yang konsisten, foto dan deskripsi yang menarik, pencatatan stok, pemantauan pesanan, serta pelayanan pelanggan yang responsif.

## 3. Tujuan Bisnis

Meningkatkan visibilitas dan jangkauan pasar produk seblak instan.

Menyediakan informasi produk, varian rasa, berat bersih, komposisi, cara penyajian, dan harga secara jelas.

Meningkatkan kemudahan pelanggan dalam melakukan pemesanan melalui marketplace.

Mengurangi kesalahan pencatatan stok dan pemrosesan pesanan.

Menyediakan data penjualan untuk evaluasi promosi dan pengembangan produk.

## 4. Ruang Lingkup

| Termasuk dalam ruang lingkup | Di luar ruang lingkup |
| --- | --- |
| Pembuatan identitas toko dan katalog produk; pengelolaan varian, harga, foto, dan stok; sinkronisasi/pencatatan pesanan marketplace; laporan penjualan sederhana; informasi dan FAQ produk. | Pengembangan marketplace sendiri; pemrosesan pembayaran kartu/e-wallet secara mandiri; layanan kurir sendiri; aplikasi mobile native; integrasi API marketplace sebelum akses dan persetujuan tersedia. |

## 5. Pemangku Kepentingan

| Pihak | Kepentingan / Tanggung jawab |
| --- | --- |
| Pemilik Kedai Anissul | Menetapkan harga, produk, kebijakan, target, dan persetujuan. |
| Admin toko | Memperbarui katalog, stok, pesanan, pertanyaan, dan laporan. |
| Pelanggan | Melihat produk, bertanya, membeli, memberi ulasan. |
| Marketplace | Menyediakan kanal transaksi, pembayaran, notifikasi, dan proses pengiriman. |
| Kurir/logistik | Mengambil dan mengantarkan paket sesuai layanan marketplace. |

## 6. Kebutuhan Bisnis

| ID | Kebutuhan | Prioritas |
| --- | --- | --- |
| BR-01 | Toko memiliki nama, logo, deskripsi, dan identitas Kedai Anissul yang konsisten. | Tinggi |
| BR-02 | Setiap produk memiliki foto, nama, deskripsi, harga, varian, berat, komposisi, dan petunjuk penyajian. | Tinggi |
| BR-03 | Admin dapat memperbarui stok dan menandai produk habis. | Tinggi |
| BR-04 | Pesanan dari marketplace dapat dipantau berdasarkan status. | Tinggi |
| BR-05 | Pelanggan dapat menghubungi toko melalui fitur pesan marketplace. | Sedang |
| BR-06 | Pemilik memperoleh rekap penjualan dan produk terlaris. | Sedang |
| BR-07 | Informasi keamanan pangan, penyimpanan, tanggal kedaluwarsa, dan alergen ditampilkan sesuai data produk yang tervalidasi. | Tinggi |

## 7. Proses Bisnis yang Diusulkan

Admin menyiapkan data produk, foto, harga, stok, dan informasi kemasan.

Admin menerbitkan katalog pada toko marketplace Kedai Anissul.

Pelanggan mencari produk, membaca informasi, memilih varian/jumlah, lalu checkout di marketplace.

Marketplace memproses pembayaran dan meneruskan notifikasi pesanan kepada toko.

Admin memeriksa pesanan, menyiapkan produk, mengemas, dan menyerahkan paket kepada kurir sesuai prosedur platform.

Status pengiriman diperbarui melalui marketplace hingga pesanan diterima.

Admin menangani pertanyaan/keluhan dan memantau ulasan.

Pemilik mengevaluasi penjualan, stok, dan efektivitas promosi.

## 8. Aturan dan Kebijakan Bisnis

Harga, biaya kirim, voucher, dan estimasi pengiriman mengikuti informasi resmi marketplace saat checkout.

Stok yang ditampilkan harus diperbarui agar tidak terjadi penjualan melebihi persediaan.

Produk hanya boleh mencantumkan klaim komposisi, tingkat kepedasan, halal, izin edar, atau masa simpan jika benar dan dapat dibuktikan.

Setiap kemasan harus memuat informasi produk yang diwajibkan oleh ketentuan yang berlaku.

Pembatalan, retur, refund, dan komplain mengikuti kebijakan marketplace serta ketentuan perlindungan konsumen.

## 9. Indikator Keberhasilan (KPI)

| KPI | Cara ukur |
| --- | --- |
| Jumlah pesanan | Total pesanan berhasil per minggu/bulan. |
| Konversi toko | Pesanan dibanding kunjungan produk/toko, jika metrik tersedia. |
| Akurasi stok | Perbandingan stok sistem dengan stok fisik. |
| Kecepatan respons | Rata-rata waktu membalas pesan pelanggan. |
| Rating produk/toko | Nilai ulasan pelanggan pada marketplace. |
| Tingkat pembatalan | Pesanan batal dibanding total pesanan. |

## 10. Risiko dan Mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Stok tidak sesuai | Pemeriksaan stok rutin dan pembaruan setelah transaksi. |
| Produk rusak/bocor saat pengiriman | Gunakan kemasan primer dan sekunder yang sesuai serta uji kemasan. |
| Informasi produk tidak akurat | Validasi komposisi, berat, masa simpan, dan klaim sebelum publikasi. |
| Perubahan kebijakan marketplace | Tinjau kebijakan platform secara berkala. |
| Ulasan negatif/komplain | SOP layanan pelanggan dan pencatatan penyelesaian masalah. |

## 11. Kriteria Penerimaan Bisnis

Toko marketplace Kedai Anissul dapat ditemukan dan menampilkan identitas yang benar.

Produk aktif memiliki foto dan informasi yang lengkap serta tervalidasi.

Admin mampu memperbarui harga dan stok.

Pesanan dapat dipantau dari masuk hingga selesai melalui marketplace.

Pemilik dapat memperoleh rekap penjualan berkala.

## 12. Persetujuan

| Peran | Nama / Tanda tangan | Tanggal |
| --- | --- | --- |
| Pemilik Kedai Anissul |  |  |
| Perwakilan pengembang |  |  |
| Admin operasional |  |  |

---

# 02. Product Requirements Document (PRD) - Kedai Anissul

PRODUCT REQUIREMENTS DOCUMENT (PRD)

Spesifikasi Produk Digital Kedai Anissul

Kedai Anissul | Dokumen Perencanaan Sistem | Versi 1.0 | 16 Desember 2026

## Catatan Asumsi

Dokumen ini disusun dengan asumsi Kedai Anissul menjual seblak instan kemasan melalui satu marketplace (misalnya Shopee atau Tokopedia). Nama marketplace belum ditentukan, sehingga rancangan dibuat netral dan dapat disesuaikan dengan aturan platform yang dipilih. Sistem yang dirancang adalah sistem pendukung operasional toko dan katalog/landing page sederhana; transaksi resmi, pembayaran, serta pengiriman tetap diproses melalui marketplace.

## 1. Gambaran Produk

Produk yang dirancang adalah kehadiran digital Kedai Anissul yang terdiri atas katalog/landing page informatif dan operasional toko pada satu marketplace. Landing page mengarahkan pelanggan ke halaman produk di marketplace; checkout dan pembayaran tidak dibangun ulang.

## 2. Sasaran Pengguna

| Pengguna | Kebutuhan utama |
| --- | --- |
| Pengunjung/pelanggan | Melihat varian, harga, detail, cara penyajian, dan menuju marketplace. |
| Admin toko | Mengelola data produk, stok, pertanyaan, serta memantau pesanan. |
| Pemilik | Memantau performa penjualan dan mengambil keputusan usaha. |

## 3. Fitur dan Persyaratan Fungsional

| ID | Fitur | Persyaratan / perilaku sistem | Prioritas |
| --- | --- | --- | --- |
| FR-01 | Beranda | Menampilkan nama Kedai Anissul, deskripsi singkat, produk unggulan, dan tombol menuju marketplace. | Must |
| FR-02 | Katalog produk | Menampilkan foto, nama, harga, ringkasan, varian, dan ketersediaan produk. | Must |
| FR-03 | Detail produk | Menampilkan komposisi, berat bersih, level pedas, isi paket, cara memasak, penyimpanan, masa simpan, serta peringatan alergen berdasarkan data valid. | Must |
| FR-04 | Tautan pembelian | Tombol beli membuka halaman produk/toko resmi Kedai Anissul di marketplace yang dipilih. | Must |
| FR-05 | Kontak/FAQ | Menampilkan jawaban pertanyaan umum dan kanal kontak resmi toko. | Should |
| FR-06 | Admin produk | Admin dapat menambah, mengubah, menonaktifkan produk, harga, foto, dan stok. | Must |
| FR-07 | Pemantauan pesanan | Admin memeriksa pesanan dan status melalui dashboard marketplace; status dapat dicatat pada sistem internal bila diperlukan. | Must |
| FR-08 | Laporan | Menyediakan rekap jumlah pesanan, omzet kotor, produk terlaris, dan stok; angka final mengikuti data transaksi marketplace. | Should |
| FR-09 | Ulasan | Menampilkan tautan atau ringkasan ulasan dari marketplace; tidak membuat ulasan palsu. | Could |

## 4. Alur Pengguna Utama

### 4.1 Pelanggan

Pelanggan membuka landing page Kedai Anissul.

Pelanggan memilih produk dan membaca detail serta informasi kemasan.

Pelanggan menekan tombol Beli di Marketplace.

Pelanggan diarahkan ke halaman produk di marketplace.

Pelanggan memilih varian/jumlah, checkout, membayar, dan melacak pesanan di marketplace.

### 4.2 Admin

Admin masuk ke dashboard marketplace atau panel internal yang disediakan.

Admin menambah/memperbarui produk dan stok.

Admin memeriksa pesanan baru di marketplace.

Admin menyiapkan dan mengemas pesanan sesuai SOP.

Admin menyerahkan paket kepada kurir dan memantau status.

Admin meninjau laporan serta menangani pertanyaan pelanggan.

## 5. Persyaratan Nonfungsional

| Aspek | Persyaratan |
| --- | --- |
| Kemudahan penggunaan | Tampilan sederhana, navigasi jelas, bahasa Indonesia, dan tombol pembelian mudah ditemukan. |
| Responsif | Halaman dapat digunakan pada ponsel, tablet, dan desktop. |
| Kinerja | Gambar dioptimalkan; halaman utama ditargetkan tampil dalam waktu wajar pada jaringan seluler. |
| Keamanan | HTTPS, akses admin berbasis autentikasi, kata sandi disimpan secara aman, dan hak akses dibatasi. |
| Privasi | Mengumpulkan data pribadi seminimal mungkin; data pembayaran ditangani marketplace. |
| Keandalan | Tautan produk diperiksa berkala dan tersedia informasi kontak jika tautan bermasalah. |
| Aksesibilitas | Kontras teks memadai, gambar memiliki teks alternatif, dan ukuran tombol nyaman disentuh. |

## 6. Struktur Halaman / Sitemap

Beranda

Katalog Seblak Instan

Detail Produk

Tentang Kedai Anissul

FAQ / Cara Penyajian

Kontak

Tombol keluar menuju toko/produk marketplace

## 7. Data Produk yang Harus Disiapkan

| Atribut | Contoh format (isi dengan data sebenarnya) |
| --- | --- |
| Nama produk | Seblak Instan Kedai Anissul |
| Varian | Original / Pedas / Extra Pedas (jika benar tersedia) |
| Harga | Rupiah; ditetapkan pemilik |
| Berat bersih | Gram sesuai hasil penimbangan |
| Isi kemasan | Daftar komponen sesuai produk aktual |
| Komposisi dan alergen | Daftar bahan yang benar dan tervalidasi |
| Petunjuk penyajian | Langkah memasak dan takaran air sesuai uji produk |
| Penyimpanan & kedaluwarsa | Mengikuti hasil penetapan masa simpan dan label produk |
| Foto | Foto asli produk dan kemasan |
| URL marketplace | Tautan resmi produk Kedai Anissul |

## 8. Batasan dan Ketergantungan

Marketplace yang digunakan belum ditentukan; nama platform dan URL final perlu diisi setelah pemilik memilih platform.

Integrasi API otomatis hanya dilakukan jika marketplace menyediakan API, akses disetujui, dan kebutuhan teknis terpenuhi.

Pembayaran, ongkos kirim, voucher, pelacakan, refund, dan kebijakan transaksi mengikuti marketplace.

Konten label dan klaim produk harus diperiksa pemilik sebelum dipublikasikan.

## 9. Kriteria Uji / Acceptance Criteria

| ID | Kriteria lulus |
| --- | --- |
| AC-01 | Halaman beranda terbuka dengan baik pada ponsel dan desktop. |
| AC-02 | Katalog menampilkan data produk yang sama dengan data yang telah disetujui pemilik. |
| AC-03 | Setiap tombol beli mengarah ke URL marketplace yang benar. |
| AC-04 | Informasi komposisi, berat, masa simpan, dan petunjuk penyajian telah diverifikasi. |
| AC-05 | Admin dapat memperbarui informasi produk tanpa mengubah kode program (jika panel admin digunakan). |
| AC-06 | Pengunjung tidak dapat mengakses fungsi admin tanpa autentikasi. |
| AC-07 | Tidak ada data kartu atau kredensial pembayaran pelanggan yang disimpan di landing page. |

## 10. Tahapan Pengembangan yang Disarankan

| Tahap | Hasil |
| --- | --- |
| 1. Discovery | Konfirmasi marketplace, varian, harga, kemasan, target pelanggan, dan kebutuhan operasional. |
| 2. Desain | Wireframe beranda, katalog, detail produk, dan versi mobile. |
| 3. Pengembangan MVP | Landing page, katalog, tautan marketplace, dan panel pengelolaan konten bila diperlukan. |
| 4. Pengujian | Uji tampilan, tautan, keamanan dasar, konten, dan alur pengguna. |
| 5. Peluncuran | Publikasi halaman dan toko marketplace; uji transaksi oleh pemilik sesuai prosedur platform. |
| 6. Evaluasi | Pantau KPI, masukan pelanggan, dan perbaiki konten/fitur. |

## 11. Hal yang Perlu Diputuskan Sebelum Implementasi

Marketplace final: Shopee, Tokopedia, TikTok Shop, atau platform lain.

Apakah landing page hanya katalog atau memerlukan panel admin dan database sendiri.

Daftar varian, harga, berat, foto, komposisi, masa simpan, dan stok aktual.

Domain/hosting, identitas visual, kontak resmi, serta URL toko marketplace.

---

# 03. Entity Relationship Diagram (ERD) - Kedai Anissul

ENTITY RELATIONSHIP DIAGRAM (ERD)

Model Data Operasional Kedai Anissul

Kedai Anissul | Dokumen Perencanaan Sistem | Versi 1.0 | 16 Desember 2026

## Catatan Asumsi

Dokumen ini disusun dengan asumsi Kedai Anissul menjual seblak instan kemasan melalui satu marketplace (misalnya Shopee atau Tokopedia). Nama marketplace belum ditentukan, sehingga rancangan dibuat netral dan dapat disesuaikan dengan aturan platform yang dipilih. Sistem yang dirancang adalah sistem pendukung operasional toko dan katalog/landing page sederhana; transaksi resmi, pembayaran, serta pengiriman tetap diproses melalui marketplace.

## 1. Tujuan ERD

ERD ini menggambarkan basis data sederhana untuk katalog dan pencatatan operasional Kedai Anissul. Transaksi pembayaran dan pengiriman resmi tetap berada pada marketplace. Jika tidak ada integrasi API, data pesanan dapat dicatat/import secara manual oleh admin.

## 2. Entitas dan Atribut

### ADMIN

admin_id (PK), nama, email (UNIQUE), password_hash, role, status, created_at

### KATEGORI

kategori_id (PK), nama_kategori, deskripsi

### PRODUK

produk_id (PK), kategori_id (FK), nama_produk, slug (UNIQUE), deskripsi, komposisi, berat_gram, petunjuk_saji, informasi_simpan, status, created_at, updated_at

### VARIAN_PRODUK

varian_id (PK), produk_id (FK), nama_varian, level_pedas, harga, sku (UNIQUE), stok, berat_tambahan_gram, status

### FOTO_PRODUK

foto_id (PK), produk_id (FK), url_foto, alt_text, urutan, is_utama

### MARKETPLACE

marketplace_id (PK), nama_platform, nama_toko, url_toko, status

### TAUTAN_MARKETPLACE

tautan_id (PK), marketplace_id (FK), varian_id (FK, nullable), produk_id (FK), url_produk, tanggal_verifikasi, status

### PELANGGAN

pelanggan_id (PK), nama_tampilan, kontak_opsional, created_at

### PESANAN

pesanan_id (PK), marketplace_id (FK), pelanggan_id (FK, nullable), nomor_pesanan_marketplace (UNIQUE), tanggal_pesanan, status_pesanan, total_produk, biaya_pengiriman, diskon, total_bayar, catatan

### DETAIL_PESANAN

detail_id (PK), pesanan_id (FK), varian_id (FK), nama_produk_snapshot, harga_satuan, jumlah, subtotal

### RIWAYAT_STOK

stok_id (PK), varian_id (FK), admin_id (FK), waktu, jenis_perubahan, jumlah_perubahan, stok_setelah, alasan

### ULASAN

ulasan_id (PK), produk_id (FK), marketplace_id (FK), rating, isi_ulasan, tanggal_ulasan, sumber_url

## 3. Relasi Antarentitas

| Relasi | Kardinalitas | Penjelasan |
| --- | --- | --- |
| KATEGORI — PRODUK | 1 : N | Satu kategori dapat memiliki banyak produk; satu produk berada dalam satu kategori. |
| PRODUK — VARIAN_PRODUK | 1 : N | Satu produk dapat memiliki beberapa varian. |
| PRODUK — FOTO_PRODUK | 1 : N | Satu produk dapat memiliki beberapa foto. |
| MARKETPLACE — TAUTAN_MARKETPLACE | 1 : N | Satu marketplace dapat menyimpan banyak tautan produk. |
| PRODUK — TAUTAN_MARKETPLACE | 1 : N | Satu produk dapat ditautkan ke satu atau lebih listing marketplace. |
| VARIAN_PRODUK — TAUTAN_MARKETPLACE | 1 : N | Tautan dapat diarahkan ke listing/varian tertentu; varian boleh kosong jika tautan berlaku untuk seluruh produk. |
| MARKETPLACE — PESANAN | 1 : N | Satu marketplace menerima banyak pesanan. |
| PELANGGAN — PESANAN | 1 : N | Satu pelanggan dapat memiliki banyak pesanan; data pelanggan boleh kosong jika tidak tersedia. |
| PESANAN — DETAIL_PESANAN | 1 : N | Satu pesanan terdiri atas satu atau lebih baris item. |
| VARIAN_PRODUK — DETAIL_PESANAN | 1 : N | Satu varian dapat muncul di banyak detail pesanan. |
| VARIAN_PRODUK — RIWAYAT_STOK | 1 : N | Setiap perubahan stok dicatat untuk varian terkait. |
| ADMIN — RIWAYAT_STOK | 1 : N | Satu admin dapat membuat banyak catatan perubahan stok. |
| PRODUK — ULASAN | 1 : N | Satu produk dapat memiliki banyak ulasan marketplace. |
| MARKETPLACE — ULASAN | 1 : N | Ulasan berasal dari marketplace tertentu. |

## 4. Diagram ERD (teks)

KATEGORI 1 ─────< N PRODUK 1 ─────< N VARIAN_PRODUK                         │                    │                         ├─────< N FOTO_PRODUK│                         ├─────< N TAUTAN_MARKETPLACE >───── 1 MARKETPLACE                         └─────< N ULASAN >───────────────── 1 MARKETPLACEMARKETPLACE 1 ─────< N PESANAN >───── 0..1 PELANGGAN                           │                           └─────< N DETAIL_PESANAN >───── 1 VARIAN_PRODUKVARIAN_PRODUK 1 ─────< N RIWAYAT_STOK >───── 1 ADMIN

## 5. Kamus Data dan Aturan Integritas

PK (Primary Key) adalah identitas unik setiap record; FK (Foreign Key) menghubungkan tabel.

Harga, subtotal, dan total disimpan sebagai bilangan desimal dengan mata uang Rupiah; jumlah dan stok berupa bilangan bulat nonnegatif.

SKU dan nomor pesanan marketplace harus unik. Nomor pesanan marketplace menjadi kunci untuk mencegah pencatatan pesanan ganda.

Detail pesanan menyimpan nama_produk_snapshot dan harga_satuan pada saat transaksi agar riwayat tidak berubah ketika katalog diperbarui.

Perubahan stok wajib dicatat pada RIWAYAT_STOK; jenis_perubahan dapat berupa MASUK, KELUAR, PENYESUAIAN, atau RETUR.

Data kontak pelanggan bersifat opsional dan hanya disimpan bila diperlukan serta memiliki dasar pemrosesan yang sah.

password_hash menyimpan hasil hash kata sandi, bukan kata sandi asli.

Jika pesanan tidak diimpor otomatis, admin memasukkan data dari dashboard marketplace secara manual.

## 6. Contoh Struktur SQL (inti)

CREATE TABLE kategori (  kategori_id BIGINT PRIMARY KEY,  nama_kategori VARCHAR(100) NOT NULL,  deskripsi TEXT);CREATE TABLE produk (  produk_id BIGINT PRIMARY KEY,  kategori_id BIGINT NOT NULL,  nama_produk VARCHAR(150) NOT NULL,  slug VARCHAR(170) UNIQUE NOT NULL,  deskripsi TEXT,  komposisi TEXT,  berat_gram INT,  petunjuk_saji TEXT,  informasi_simpan TEXT,  status VARCHAR(20) NOT NULL,  FOREIGN KEY (kategori_id) REFERENCES kategori(kategori_id));CREATE TABLE varian_produk (  varian_id BIGINT PRIMARY KEY,  produk_id BIGINT NOT NULL,  nama_varian VARCHAR(100) NOT NULL,  harga DECIMAL(12,2) NOT NULL,  sku VARCHAR(60) UNIQUE NOT NULL,  stok INT NOT NULL DEFAULT 0,  status VARCHAR(20) NOT NULL,  FOREIGN KEY (produk_id) REFERENCES produk(produk_id));CREATE TABLE pesanan (  pesanan_id BIGINT PRIMARY KEY,  marketplace_id BIGINT NOT NULL,  nomor_pesanan_marketplace VARCHAR(100) UNIQUE NOT NULL,  tanggal_pesanan DATETIME NOT NULL,  status_pesanan VARCHAR(30) NOT NULL,  total_bayar DECIMAL(12,2) NOT NULL);CREATE TABLE detail_pesanan (  detail_id BIGINT PRIMARY KEY,  pesanan_id BIGINT NOT NULL,  varian_id BIGINT NOT NULL,  nama_produk_snapshot VARCHAR(150) NOT NULL,  harga_satuan DECIMAL(12,2) NOT NULL,  jumlah INT NOT NULL,  subtotal DECIMAL(12,2) NOT NULL,  FOREIGN KEY (pesanan_id) REFERENCES pesanan(pesanan_id),  FOREIGN KEY (varian_id) REFERENCES varian_produk(varian_id));

## 7. Catatan Implementasi

ERD ini merupakan rancangan awal yang dapat dikembangkan. Sebelum database dibuat, tentukan apakah katalog akan dikelola dari website sendiri atau cukup dari dashboard marketplace. Untuk integrasi otomatis, struktur pesanan, status, dan sinkronisasi stok harus disesuaikan dengan API resmi marketplace yang dipilih.

## 8. Validasi Sebelum Produksi

Konfirmasi seluruh atribut produk dengan pemilik Kedai Anissul.

Pastikan kebijakan retensi dan perlindungan data pelanggan diterapkan.

Uji constraint foreign key, nilai stok, harga, SKU, dan nomor pesanan.

Rencanakan backup database dan pembatasan akses admin.
