import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { BOOKING_CATEGORIES, type BookingCategory } from "./constants";
import type { LocalEnquiryRef } from "./types";
import { createQuickWhatsappUrl } from "./whatsapp";
import type { WhatsappRouteCategory } from "@/config/contact";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getSafeSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (!raw) return "https://viraathotel.com";
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized).origin;
  } catch {
    return "https://viraathotel.com";
  }
}

export function formatINR(
  amount: number | null | undefined,
  fallback = "Tariff on Request"
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return fallback;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(`${checkIn}T00:00:00Z`);
  const end = new Date(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diff = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff > 0 ? diff : 0;
}

export function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatDisplayDate(isoDate: string | null | undefined): string {
  if (!isoDate) return "—";
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

/**
 * Generates a temporary frontend-only enquiry reference ID so guests and the
 * VIRAAT desk can easily reference the same WhatsApp thread.
 */
export function generateReferenceId(
  category: BookingCategory | "contact"
): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  const found = BOOKING_CATEGORIES.find((c) => c.value === category);
  const prefix = category === "contact" ? "CT" : found?.prefix ?? "EN";
  return `VIR-${prefix}-${y}${m}${d}-${rand}`;
}

export function getCategoryLabel(category: string): string {
  return (
    BOOKING_CATEGORIES.find((c) => c.value === category)?.label ?? category
  );
}

export function buildWhatsappUrl(params: {
  phone?: string;
  routeCategory?: WhatsappRouteCategory;
  category?: string;
  date?: string;
  guests?: number | string;
  details?: string;
  referenceId?: string;
}): string {
  return createQuickWhatsappUrl({
    category: params.routeCategory,
    overrideNumber: params.phone,
    label: params.category,
    date: params.date,
    guests: params.guests,
    details: params.details,
    referenceId: params.referenceId,
  });
}

export function isValidPhoneInput(value: string): boolean {
  const trimmed = value.trim();
  const digitsOnly = trimmed.replace(/[^0-9]/g, "");
  return (
    digitsOnly.length >= 10 &&
    digitsOnly.length <= 15 &&
    /^[+0-9\s()-]+$/.test(trimmed)
  );
}

export function isValidEmailInput(value: string): boolean {
  const trimmed = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Non-sensitive temporary enquiry reference storage (browser localStorage only).
 * Never stores customer phone numbers, emails, names, passwords, or payment data.
 */
const LOCAL_REFS_KEY = "viraat_temp_enquiry_refs";

export function getLocalEnquiryRefs(): LocalEnquiryRef[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REFS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalEnquiryRef[]) : [];
  } catch {
    return [];
  }
}

export function saveLocalEnquiryRef(record: LocalEnquiryRef): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getLocalEnquiryRefs().filter(
      (r) => r.referenceId !== record.referenceId
    );
    const updated = [record, ...existing].slice(0, 12);
    window.localStorage.setItem(LOCAL_REFS_KEY, JSON.stringify(updated));
  } catch {
    // localStorage unavailable
  }
}

export function findLocalEnquiryRef(refId: string): LocalEnquiryRef | null {
  const target = refId.trim().toUpperCase();
  if (!target) return null;
  return (
    getLocalEnquiryRefs().find(
      (r) => r.referenceId.toUpperCase() === target
    ) ?? null
  );
}
