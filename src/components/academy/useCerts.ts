"use client";

import { useSyncExternalStore } from "react";
import { loadCerts, STORAGE_KEY, UPDATE_EVENT, type EarnedCert } from "@/lib/academy";

const EMPTY: EarnedCert[] = [];
let cacheRaw: string | null | undefined;
let cacheVal: EarnedCert[] = EMPTY;

function getSnapshot(): EarnedCert[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheVal = raw ? loadCerts() : EMPTY;
  }
  return cacheVal;
}

function subscribe(cb: () => void) {
  window.addEventListener(UPDATE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(UPDATE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** Certificates earned in this browser (empty during SSR). */
export function useEarnedCerts(): EarnedCert[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}
