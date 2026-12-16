import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Accepts name@ac.bd and subdomains such as student@iiuc.ac.bd
const INSTITUTIONAL_EMAIL = /^[^\s@]+@([a-z0-9-]+\.)*ac\.bd$/i;
export const isInstitutionalEmail = (email = "") => INSTITUTIONAL_EMAIL.test(email.trim());

export function formatDate(ts) {
  if (!ts || !ts.toDate) return "Just now";
  return ts.toDate().toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
