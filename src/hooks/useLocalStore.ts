"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  CartItem,
  DetailPesanan,
  FotoProduk,
  JenisPerubahanStok,
  LocalStoreState,
  Pesanan,
  Produk,
  RiwayatStok,
  StatusPesanan,
  TautanMarketplace,
  Ulasan,
  VarianProduk,
} from "@/types";
import { SEED_ADMINS } from "@/data/admin";
import {
  SEED_FOTO,
  SEED_KATEGORI,
  SEED_PRODUK,
  SEED_VARIAN,
} from "@/data/catalog";
import { SEED_MARKETPLACE, SEED_TAUTAN_MARKETPLACE } from "@/data/marketplace";
import {
  SEED_DETAIL_PESANAN,
  SEED_PELANGGAN,
  SEED_PESANAN,
  SEED_RIWAYAT_STOK,
} from "@/data/orders";
import { SEED_ULASAN } from "@/data/reviews";

const STORE_KEY = "kedai_anissul_store_v1";
const STORE_EVENT = "kedai_anissul_store_change";

function buildInitialStore(): LocalStoreState {
  return {
    admins: SEED_ADMINS,
    kategori: SEED_KATEGORI,
    produk: SEED_PRODUK,
    varian: SEED_VARIAN,
    foto: SEED_FOTO,
    marketplace: SEED_MARKETPLACE,
    tautanMarketplace: SEED_TAUTAN_MARKETPLACE,
    pelanggan: SEED_PELANGGAN,
    pesanan: SEED_PESANAN,
    detailPesanan: SEED_DETAIL_PESANAN,
    riwayatStok: SEED_RIWAYAT_STOK,
    ulasan: SEED_ULASAN,
    cart: [],
  };
}

const INITIAL_STORE = buildInitialStore();
let cachedStoreRaw: string | null | undefined = undefined;
let cachedStore: LocalStoreState = INITIAL_STORE;

function getStoreSnapshot(): LocalStoreState {
  if (typeof window === "undefined") return INITIAL_STORE;
  const raw = window.localStorage.getItem(STORE_KEY);
  if (raw === cachedStoreRaw) return cachedStore;
  cachedStoreRaw = raw;
  if (!raw) {
    try {
      const serialized = JSON.stringify(INITIAL_STORE);
      window.localStorage.setItem(STORE_KEY, serialized);
      cachedStoreRaw = serialized;
    } catch {
      // Ignore storage quota errors
    }
    cachedStore = INITIAL_STORE;
    return cachedStore;
  }
  try {
    const parsed = JSON.parse(raw) as LocalStoreState;
    if (parsed && Array.isArray(parsed.produk)) {
      const hasWebChannel = parsed.marketplace?.some(
        (m) => m.marketplace_id === 3
      );
      cachedStore = {
        ...parsed,
        marketplace: hasWebChannel
          ? parsed.marketplace
          : [
              ...(parsed.marketplace ?? SEED_MARKETPLACE),
              ...SEED_MARKETPLACE.filter((m) => m.marketplace_id === 3),
            ],
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      };
    } else {
      cachedStore = INITIAL_STORE;
    }
  } catch {
    cachedStore = INITIAL_STORE;
  }
  return cachedStore;
}

function getServerStoreSnapshot(): LocalStoreState {
  return INITIAL_STORE;
}

function subscribeStore(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(STORE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(STORE_EVENT, handler);
  };
}

function nextId<T>(items: T[], selector: (item: T) => number): number {
  if (items.length === 0) return 1;
  return Math.max(...items.map(selector)) + 1;
}

export function useLocalStore() {
  const store = useSyncExternalStore(
    subscribeStore,
    getStoreSnapshot,
    getServerStoreSnapshot
  );

  const isHydrated = useSyncExternalStore(
    subscribeStore,
    () => true,
    () => false
  );

  const persist = useCallback(
    (updater: (prev: LocalStoreState) => LocalStoreState) => {
      const current = getStoreSnapshot();
      const next = updater(current);
      try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      window.dispatchEvent(new Event(STORE_EVENT));
    },
    []
  );

  const resetToSeed = useCallback(() => {
    const initial = buildInitialStore();
    window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
    window.dispatchEvent(new Event(STORE_EVENT));
  }, []);

  const saveProduk = useCallback(
    (
      input: Omit<Produk, "produk_id" | "created_at" | "updated_at"> & {
        produk_id?: number;
      },
      fotoUtamaUrl?: string
    ): { ok: boolean; error?: string; produk_id?: number } => {
      const slugNorm = input.slug.trim().toLowerCase();
      if (!slugNorm || !input.nama_produk.trim()) {
        return { ok: false, error: "Nama produk dan slug wajib diisi." };
      }

      const duplicateSlug = store.produk.find(
        (p) =>
          p.slug.toLowerCase() === slugNorm && p.produk_id !== input.produk_id
      );
      if (duplicateSlug) {
        return { ok: false, error: "Slug produk sudah digunakan." };
      }

      const now = new Date().toISOString();
      let savedId = input.produk_id;

      persist((prev) => {
        if (input.produk_id) {
          const updatedProduk = prev.produk.map((p) =>
            p.produk_id === input.produk_id
              ? { ...p, ...input, slug: slugNorm, updated_at: now }
              : p
          );
          let updatedFoto = prev.foto;
          if (fotoUtamaUrl && fotoUtamaUrl.trim()) {
            const hasMain = prev.foto.some(
              (f) => f.produk_id === input.produk_id && f.is_utama
            );
            if (hasMain) {
              updatedFoto = prev.foto.map((f) =>
                f.produk_id === input.produk_id && f.is_utama
                  ? { ...f, url_foto: fotoUtamaUrl.trim() }
                  : f
              );
            } else {
              const newFoto: FotoProduk = {
                foto_id: nextId(prev.foto, (f) => f.foto_id),
                produk_id: input.produk_id,
                url_foto: fotoUtamaUrl.trim(),
                alt_text: input.nama_produk.trim(),
                urutan: 1,
                is_utama: true,
              };
              updatedFoto = [...prev.foto, newFoto];
            }
          }
          return { ...prev, produk: updatedProduk, foto: updatedFoto };
        }

        const newId = nextId(prev.produk, (p) => p.produk_id);
        savedId = newId;
        const newProduk: Produk = {
          ...input,
          produk_id: newId,
          slug: slugNorm,
          created_at: now,
          updated_at: now,
        };
        const newFotoList: FotoProduk[] = fotoUtamaUrl?.trim()
          ? [
              ...prev.foto,
              {
                foto_id: nextId(prev.foto, (f) => f.foto_id),
                produk_id: newId,
                url_foto: fotoUtamaUrl.trim(),
                alt_text: input.nama_produk.trim(),
                urutan: 1,
                is_utama: true,
              },
            ]
          : prev.foto;

        return {
          ...prev,
          produk: [...prev.produk, newProduk],
          foto: newFotoList,
        };
      });

      return { ok: true, produk_id: savedId };
    },
    [persist, store.produk]
  );

  const saveVarian = useCallback(
    (
      input: Omit<VarianProduk, "varian_id"> & { varian_id?: number }
    ): { ok: boolean; error?: string } => {
      if (input.harga < 0 || input.stok < 0) {
        return { ok: false, error: "Harga dan stok tidak boleh negatif." };
      }
      const skuNorm = input.sku.trim().toUpperCase();
      if (!skuNorm) {
        return { ok: false, error: "SKU wajib diisi." };
      }
      const dupSku = store.varian.find(
        (v) => v.sku.toUpperCase() === skuNorm && v.varian_id !== input.varian_id
      );
      if (dupSku) {
        return { ok: false, error: `SKU ${skuNorm} sudah terdaftar.` };
      }

      persist((prev) => {
        if (input.varian_id) {
          return {
            ...prev,
            varian: prev.varian.map((v) =>
              v.varian_id === input.varian_id
                ? { ...v, ...input, sku: skuNorm, stok: Math.floor(input.stok) }
                : v
            ),
          };
        }
        const newVarian: VarianProduk = {
          ...input,
          varian_id: nextId(prev.varian, (v) => v.varian_id),
          sku: skuNorm,
          stok: Math.floor(input.stok),
        };
        return { ...prev, varian: [...prev.varian, newVarian] };
      });

      return { ok: true };
    },
    [persist, store.varian]
  );

  const adjustStock = useCallback(
    (params: {
      varian_id: number;
      admin_id: number;
      jenis_perubahan: JenisPerubahanStok;
      jumlah: number;
      alasan: string;
    }): { ok: boolean; error?: string } => {
      const qty = Math.floor(params.jumlah);
      if (qty < 0) {
        return { ok: false, error: "Jumlah perubahan tidak boleh negatif." };
      }
      const target = store.varian.find((v) => v.varian_id === params.varian_id);
      if (!target) {
        return { ok: false, error: "Varian tidak ditemukan." };
      }

      let nextStok = target.stok;
      if (
        params.jenis_perubahan === "MASUK" ||
        params.jenis_perubahan === "RETUR"
      ) {
        nextStok = target.stok + qty;
      } else if (params.jenis_perubahan === "KELUAR") {
        if (target.stok - qty < 0) {
          return { ok: false, error: "Stok tidak mencukupi untuk dikurangi." };
        }
        nextStok = target.stok - qty;
      } else if (params.jenis_perubahan === "PENYESUAIAN") {
        nextStok = qty;
      }

      persist((prev) => {
        const logEntry: RiwayatStok = {
          stok_id: nextId(prev.riwayatStok, (r) => r.stok_id),
          varian_id: params.varian_id,
          admin_id: params.admin_id,
          waktu: new Date().toISOString(),
          jenis_perubahan: params.jenis_perubahan,
          jumlah_perubahan: qty,
          stok_setelah: nextStok,
          alasan: params.alasan.trim() || "Penyesuaian stok admin",
        };
        return {
          ...prev,
          varian: prev.varian.map((v) =>
            v.varian_id === params.varian_id ? { ...v, stok: nextStok } : v
          ),
          riwayatStok: [logEntry, ...prev.riwayatStok],
        };
      });

      return { ok: true };
    },
    [persist, store.varian]
  );

  const addOrder = useCallback(
    (params: {
      marketplace_id: number;
      nomor_pesanan_marketplace: string;
      nama_pelanggan: string;
      status_pesanan: StatusPesanan;
      varian_id: number;
      jumlah: number;
      biaya_pengiriman: number;
      diskon: number;
      catatan: string;
      admin_id: number;
    }): { ok: boolean; error?: string } => {
      const noOrder = params.nomor_pesanan_marketplace.trim().toUpperCase();
      if (!noOrder) {
        return { ok: false, error: "Nomor pesanan marketplace wajib diisi." };
      }
      if (
        store.pesanan.some(
          (p) => p.nomor_pesanan_marketplace.toUpperCase() === noOrder
        )
      ) {
        return {
          ok: false,
          error: `Nomor pesanan ${noOrder} sudah tercatat (anti duplikasi).`,
        };
      }
      const varian = store.varian.find((v) => v.varian_id === params.varian_id);
      const produk = varian
        ? store.produk.find((p) => p.produk_id === varian.produk_id)
        : undefined;
      if (!varian || !produk) {
        return { ok: false, error: "Varian produk tidak ditemukan." };
      }
      const qty = Math.floor(params.jumlah);
      if (qty <= 0) {
        return { ok: false, error: "Jumlah pesanan minimal 1." };
      }

      const subtotal = varian.harga * qty;
      const totalBayar = Math.max(
        0,
        subtotal +
          Math.max(0, params.biaya_pengiriman) -
          Math.max(0, params.diskon)
      );

      persist((prev) => {
        const now = new Date().toISOString();
        let pelangganId: number | null = null;
        let nextPelanggan = prev.pelanggan;
        if (params.nama_pelanggan.trim()) {
          pelangganId = nextId(prev.pelanggan, (c) => c.pelanggan_id);
          nextPelanggan = [
            ...prev.pelanggan,
            {
              pelanggan_id: pelangganId,
              nama_tampilan: params.nama_pelanggan.trim(),
              kontak_opsional: null,
              created_at: now,
            },
          ];
        }

        const pesananId = nextId(prev.pesanan, (p) => p.pesanan_id);
        const newPesanan: Pesanan = {
          pesanan_id: pesananId,
          marketplace_id: params.marketplace_id,
          pelanggan_id: pelangganId,
          nomor_pesanan_marketplace: noOrder,
          tanggal_pesanan: now,
          status_pesanan: params.status_pesanan,
          total_produk: subtotal,
          biaya_pengiriman: Math.max(0, params.biaya_pengiriman),
          diskon: Math.max(0, params.diskon),
          total_bayar: totalBayar,
          catatan: params.catatan.trim(),
        };

        const newDetail: DetailPesanan = {
          detail_id: nextId(prev.detailPesanan, (d) => d.detail_id),
          pesanan_id: pesananId,
          varian_id: varian.varian_id,
          nama_produk_snapshot: `${produk.nama_produk} — ${varian.nama_varian}`,
          harga_satuan: varian.harga,
          jumlah: qty,
          subtotal,
        };

        const stokSetelah = Math.max(0, varian.stok - qty);
        const stokLog: RiwayatStok = {
          stok_id: nextId(prev.riwayatStok, (r) => r.stok_id),
          varian_id: varian.varian_id,
          admin_id: params.admin_id,
          waktu: now,
          jenis_perubahan: "KELUAR",
          jumlah_perubahan: qty,
          stok_setelah: stokSetelah,
          alasan: `Pesanan ${noOrder}`,
        };

        return {
          ...prev,
          pelanggan: nextPelanggan,
          pesanan: [newPesanan, ...prev.pesanan],
          detailPesanan: [...prev.detailPesanan, newDetail],
          varian: prev.varian.map((v) =>
            v.varian_id === varian.varian_id ? { ...v, stok: stokSetelah } : v
          ),
          riwayatStok: [stokLog, ...prev.riwayatStok],
        };
      });

      return { ok: true };
    },
    [persist, store.pesanan, store.produk, store.varian]
  );

  const updateOrderStatus = useCallback(
    (pesanan_id: number, status_pesanan: StatusPesanan) => {
      persist((prev) => ({
        ...prev,
        pesanan: prev.pesanan.map((p) =>
          p.pesanan_id === pesanan_id ? { ...p, status_pesanan } : p
        ),
      }));
    },
    [persist]
  );

  const upsertMarketplaceLink = useCallback(
    (
      input: Omit<TautanMarketplace, "tautan_id"> & { tautan_id?: number }
    ) => {
      persist((prev) => {
        if (input.tautan_id) {
          return {
            ...prev,
            tautanMarketplace: prev.tautanMarketplace.map((t) =>
              t.tautan_id === input.tautan_id ? { ...t, ...input } : t
            ),
          };
        }
        return {
          ...prev,
          tautanMarketplace: [
            ...prev.tautanMarketplace,
            {
              ...input,
              tautan_id: nextId(prev.tautanMarketplace, (t) => t.tautan_id),
            },
          ],
        };
      });
    },
    [persist]
  );

  const addReview = useCallback(
    (input: Omit<Ulasan, "ulasan_id">) => {
      persist((prev) => ({
        ...prev,
        ulasan: [
          {
            ...input,
            ulasan_id: nextId(prev.ulasan, (u) => u.ulasan_id),
          },
          ...prev.ulasan,
        ],
      }));
    },
    [persist]
  );

  const addToCart = useCallback(
    (varian_id: number, qty = 1): { ok: boolean; error?: string } => {
      const varian = store.varian.find(
        (v) => v.varian_id === varian_id && v.status === "AKTIF"
      );
      if (!varian) {
        return { ok: false, error: "Varian produk tidak ditemukan." };
      }
      if (varian.stok <= 0) {
        return { ok: false, error: "Maaf, stok varian ini sedang habis." };
      }

      const safeQty = Math.max(1, Math.floor(qty));
      const existing = store.cart.find((c) => c.varian_id === varian_id);
      const nextQty = Math.min(varian.stok, (existing?.qty ?? 0) + safeQty);

      persist((prev) => {
        const exists = prev.cart.some((c) => c.varian_id === varian_id);
        const nextCart: CartItem[] = exists
          ? prev.cart.map((c) =>
              c.varian_id === varian_id ? { ...c, qty: nextQty } : c
            )
          : [
              ...prev.cart,
              { varian_id, produk_id: varian.produk_id, qty: nextQty },
            ];
        return { ...prev, cart: nextCart };
      });

      return { ok: true };
    },
    [persist, store.cart, store.varian]
  );

  const updateCartQty = useCallback(
    (varian_id: number, qty: number) => {
      const varian = store.varian.find((v) => v.varian_id === varian_id);
      const maxStok = varian?.stok ?? 0;
      const safeQty = Math.floor(qty);

      persist((prev) => {
        if (safeQty <= 0 || maxStok <= 0) {
          return {
            ...prev,
            cart: prev.cart.filter((c) => c.varian_id !== varian_id),
          };
        }
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.varian_id === varian_id
              ? { ...c, qty: Math.min(maxStok, safeQty) }
              : c
          ),
        };
      });
    },
    [persist, store.varian]
  );

  const removeFromCart = useCallback(
    (varian_id: number) => {
      persist((prev) => ({
        ...prev,
        cart: prev.cart.filter((c) => c.varian_id !== varian_id),
      }));
    },
    [persist]
  );

  const clearCart = useCallback(() => {
    persist((prev) => ({ ...prev, cart: [] }));
  }, [persist]);

  const placeDirectOrder = useCallback(
    (params: {
      nama_penerima: string;
      telepon: string;
      alamat_pengiriman: string;
      kurir: string;
      biaya_pengiriman: number;
      metode_pembayaran: string;
      catatan: string;
      items?: CartItem[];
    }): {
      ok: boolean;
      error?: string;
      nomor_pesanan?: string;
      pesanan_id?: number;
    } => {
      const nama = params.nama_penerima.trim();
      const telp = params.telepon.trim();
      const alamat = params.alamat_pengiriman.trim();
      if (!nama || !telp || !alamat) {
        return {
          ok: false,
          error: "Nama penerima, nomor WhatsApp, dan alamat lengkap wajib diisi.",
        };
      }

      const sourceItems = params.items ?? store.cart;
      if (sourceItems.length === 0) {
        return { ok: false, error: "Keranjang belanja masih kosong." };
      }

      const resolvedLines: Array<{
        varian: VarianProduk;
        produk: Produk;
        qty: number;
        subtotal: number;
      }> = [];

      for (const item of sourceItems) {
        const varian = store.varian.find(
          (v) => v.varian_id === item.varian_id && v.status === "AKTIF"
        );
        const produk = varian
          ? store.produk.find(
              (p) => p.produk_id === varian.produk_id && p.status === "AKTIF"
            )
          : undefined;
        if (!varian || !produk) {
          return {
            ok: false,
            error: "Salah satu produk di keranjang sudah tidak tersedia.",
          };
        }
        const qty = Math.floor(item.qty);
        if (qty <= 0 || qty > varian.stok) {
          return {
            ok: false,
            error: `Stok ${produk.nama_produk} (${varian.nama_varian}) tidak mencukupi (tersisa ${varian.stok}).`,
          };
        }
        resolvedLines.push({
          varian,
          produk,
          qty,
          subtotal: varian.harga * qty,
        });
      }

      const now = new Date();
      const yy = String(now.getFullYear()).slice(-2);
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");
      const rand = String(Math.floor(1000 + Math.random() * 9000));
      const noPesanan = `WEB-${yy}${mm}${dd}-${rand}`;

      const totalProduk = resolvedLines.reduce((s, l) => s + l.subtotal, 0);
      const ongkir = Math.max(0, Math.floor(params.biaya_pengiriman));
      const totalBayar = totalProduk + ongkir;
      let createdOrderId = 0;

      persist((prev) => {
        const isoNow = now.toISOString();
        const pelangganId = nextId(prev.pelanggan, (c) => c.pelanggan_id);
        const nextPelanggan = [
          ...prev.pelanggan,
          {
            pelanggan_id: pelangganId,
            nama_tampilan: nama,
            kontak_opsional: telp,
            created_at: isoNow,
          },
        ];

        const pesananId = nextId(prev.pesanan, (p) => p.pesanan_id);
        createdOrderId = pesananId;

        const newPesanan: Pesanan = {
          pesanan_id: pesananId,
          marketplace_id: 3,
          pelanggan_id: pelangganId,
          nomor_pesanan_marketplace: noPesanan,
          tanggal_pesanan: isoNow,
          status_pesanan: "BARU",
          total_produk: totalProduk,
          biaya_pengiriman: ongkir,
          diskon: 0,
          total_bayar: totalBayar,
          catatan: params.catatan.trim(),
          alamat_pengiriman: alamat,
          kurir: params.kurir,
          metode_pembayaran: params.metode_pembayaran,
        };

        let nextDetailId = nextId(prev.detailPesanan, (d) => d.detail_id);
        const newDetails: DetailPesanan[] = resolvedLines.map((line) => ({
          detail_id: nextDetailId++,
          pesanan_id: pesananId,
          varian_id: line.varian.varian_id,
          nama_produk_snapshot: `${line.produk.nama_produk} — ${line.varian.nama_varian}`,
          harga_satuan: line.varian.harga,
          jumlah: line.qty,
          subtotal: line.subtotal,
        }));

        let nextStokId = nextId(prev.riwayatStok, (r) => r.stok_id);
        const qtyByVarian = new Map<number, number>();
        for (const line of resolvedLines) {
          qtyByVarian.set(
            line.varian.varian_id,
            (qtyByVarian.get(line.varian.varian_id) ?? 0) + line.qty
          );
        }

        const nextVarian = prev.varian.map((v) => {
          const orderedQty = qtyByVarian.get(v.varian_id);
          if (!orderedQty) return v;
          return { ...v, stok: Math.max(0, v.stok - orderedQty) };
        });

        const newLogs: RiwayatStok[] = resolvedLines.map((line) => {
          const updated = nextVarian.find(
            (v) => v.varian_id === line.varian.varian_id
          );
          return {
            stok_id: nextStokId++,
            varian_id: line.varian.varian_id,
            admin_id: 1,
            waktu: isoNow,
            jenis_perubahan: "KELUAR",
            jumlah_perubahan: line.qty,
            stok_setelah: updated?.stok ?? 0,
            alasan: `Pesanan Web ${noPesanan}`,
          };
        });

        return {
          ...prev,
          pelanggan: nextPelanggan,
          pesanan: [newPesanan, ...prev.pesanan],
          detailPesanan: [...prev.detailPesanan, ...newDetails],
          varian: nextVarian,
          riwayatStok: [...newLogs, ...prev.riwayatStok],
          cart: [],
        };
      });

      return {
        ok: true,
        nomor_pesanan: noPesanan,
        pesanan_id: createdOrderId,
      };
    },
    [persist, store.cart, store.produk, store.varian]
  );

  return {
    store,
    isHydrated,
    resetToSeed,
    saveProduk,
    saveVarian,
    adjustStock,
    addOrder,
    updateOrderStatus,
    upsertMarketplaceLink,
    addReview,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    placeDirectOrder,
  };
}
