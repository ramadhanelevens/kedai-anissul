"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Admin } from "@/types";
import { SEED_ADMINS, simpleLocalHash } from "@/data/admin";

const SESSION_KEY = "kedai_anissul_admin_session_v1";
const AUTH_EVENT = "kedai_anissul_auth_change";

export interface AdminSession {
  admin_id: number;
  nama: string;
  email: string;
  role: Admin["role"];
  loggedInAt: string;
}

let cachedRaw: string | null | undefined = undefined;
let cachedSession: AdminSession | null = null;

function getSessionSnapshot(): AdminSession | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (raw === cachedRaw) return cachedSession;
  cachedRaw = raw;
  if (!raw) {
    cachedSession = null;
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as AdminSession;
    cachedSession = parsed && parsed.admin_id && parsed.email ? parsed : null;
  } catch {
    cachedSession = null;
  }
  return cachedSession;
}

function getServerSnapshot(): AdminSession | null {
  return null;
}

function subscribeAuth(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener(AUTH_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(AUTH_EVENT, handler);
  };
}

export function useAdminAuth() {
  const session = useSyncExternalStore(
    subscribeAuth,
    getSessionSnapshot,
    getServerSnapshot
  );

  const isReady = useSyncExternalStore(
    subscribeAuth,
    () => true,
    () => false
  );

  const login = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const normalizedEmail = email.trim().toLowerCase();
      const matched = SEED_ADMINS.find(
        (a) => a.email.toLowerCase() === normalizedEmail && a.status === "AKTIF"
      );
      if (!matched) {
        return { ok: false, error: "Email admin tidak ditemukan atau nonaktif." };
      }
      if (matched.password_hash !== simpleLocalHash(password)) {
        return { ok: false, error: "Kata sandi salah." };
      }

      const nextSession: AdminSession = {
        admin_id: matched.admin_id,
        nama: matched.nama,
        email: matched.email,
        role: matched.role,
        loggedInAt: new Date().toISOString(),
      };
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      window.dispatchEvent(new Event(AUTH_EVENT));
      return { ok: true };
    },
    []
  );

  const logout = useCallback(() => {
    window.localStorage.removeItem(SESSION_KEY);
    window.dispatchEvent(new Event(AUTH_EVENT));
  }, []);

  return { session, isReady, login, logout };
}
