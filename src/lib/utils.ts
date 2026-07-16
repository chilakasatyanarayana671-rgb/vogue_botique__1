import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(
  price: number | string | null | undefined,
  options: {
    currency?: string;
    notation?: Intl.NumberFormatOptions["notation"];
  } = {}
) {
  if (price === null || price === undefined) return "";
  const { currency = "INR", notation } = options;

  const rawPrice = typeof price === "string" ? parseFloat(price) : price;
  // Convert standard USD base prices to INR (1 USD = 83 INR)
  const numericPrice = rawPrice * 83;

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    notation,
    minimumFractionDigits: 2,
  }).format(numericPrice);
}

export function absoluteUrl(path: string) {
  if (typeof window !== "undefined") return path;
  if (process.env.NEXTAUTH_URL) return `${process.env.NEXTAUTH_URL}${path}`;
  return `http://localhost:3000${path}`;
}

export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-") // Replace multiple - with single -
    .replace(/^-+/, "") // Trim - from start of text
    .replace(/-+$/, ""); // Trim - from end of text
}
