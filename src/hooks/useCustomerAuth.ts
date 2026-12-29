"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Pelanggan } from "@/types";

const CUSTOMER_KEY = "kedai_anissul_customer_session_v1";
const CUSTOMER_EVENT = "kedai_anissul_customer_change";

export const DEMO_CUSTOMER: Pelanggan = {
  pelanggan_id: 101,
  nama_tampilan: "Anisa Putri",
  kontak_opsional: "anisa@demo.id",
  created_at: "2026-12-16T08:00:00+07:00",
};

let cachedRaw: string | null | undefined = undefined;
let cachedCustomer: Pelanggan | null = null;

function getCustomerSnapshot(): Pelanggan | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(CUSTOMER_KEY);
  if (raw === cachedRaw) return cachedCustomer;
  cachedRaw = raw;
  if (!raw) {
    cachedCustomer = null;
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as Pelanggan;
    cachedCustomer =
      parsed && parsed.nama_tampilan ? parsed : null;
  } catch {
    cachedCustomer = null;
  }
  return cachedCustomer;
}

function getServerCustomerSnapshot(): Pelanggan | null {
  return null;
}

function subscribeCustomer(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(CUSTOMER_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CUSTOMER_EVENT, handler);
  };
}

export function useCustomerAuth() {
  const customer = useSyncExternalStore(
    subscribeCustomer,
    getCustomerSnapshot,
    getServerCustomerSnapshot
  );

  const isReady = useSyncExternalStore(
    subscribeCustomer,
    () => true,
    () => false
  );

  const loginCustomer = useCallback(
    (nama_tampilan: string, kontak_opsional?: string): { ok: boolean; error?: string } => {
      const nama = nama_tampilan.trim();
      if (!nama) {
        return { ok: false, error: "Nama tampilan wajib diisi." };
      }
      const nextCustomer: Pelanggan = {
        pelanggan_id:
          nama.toLowerCase() === DEMO_CUSTOMER.nama_tampilan.toLowerCase()
            ? DEMO_CUSTOMER.pelanggan_id
            : Date.now(),
        nama_tampilan: nama,
        kontak_opsional: kontak_opsional?.trim() || null,
        created_at: new Date().toISOString(),
      };
      window.localStorage.setItem(CUSTOMER_KEY, JSON.stringify(nextCustomer));
      window.dispatchEvent(new Event(CUSTOMER_EVENT));
      return { ok: true };
    },
    []
  );

  const logoutCustomer = useCallback(() => {
    window.localStorage.removeItem(CUSTOMER_KEY);
    window.dispatchEvent(new Event(CUSTOMER_EVENT));
  }, []);

  return { customer, isReady, loginCustomer, logoutCustomer };
}
