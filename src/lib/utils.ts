import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Absolute URL from a path */
export function absoluteUrl(path: string) {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://example.com";
  return `${base}${path}`;
}

/** Truncate a string with an ellipsis */
export function truncate(str: string, length: number) {
  return str.length > length ? `${str.slice(0, length - 3)}...` : str;
}
