import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatBDT(amount) {
  const num = Number(amount) || 0;
  return `৳${num.toLocaleString("en-BD")}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getDashboardPath(role) {
  const r = String(role || "USER").toUpperCase();
  if (r === "ADMIN") return "/dashboard/admin";
  if (r === "OPERATOR") return "/dashboard/operator";
  return "/dashboard/patient";
}

export function getRoleLabel(role) {
  const r = String(role || "USER").toUpperCase();
  if (r === "ADMIN") return "ADMIN";
  if (r === "OPERATOR") return "OPERATOR";
  return "PATIENT";
}
