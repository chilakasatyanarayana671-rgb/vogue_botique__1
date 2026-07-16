"use server";

import db from "@/lib/db";
import { FALLBACK_PRODUCTS } from "@/lib/fallbacks";

export async function getProductsByIds(ids: string[]) {
  if (!ids || ids.length === 0) return [];

  try {
    const products = await db.product.findMany({
      where: {
        id: { in: ids },
        status: "ACTIVE",
      },
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
    });

    if (products.length === 0) {
      // Fallback
      return FALLBACK_PRODUCTS.filter((p) => ids.includes(p.id));
    }

    return products.map((product) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      brand: product.brand,
      basePrice: Number(product.basePrice),
      salePrice: product.salePrice ? Number(product.salePrice) : null,
      images: product.images.map((img) => ({ url: img.url, alt: img.alt || undefined })),
    }));
  } catch (error) {
    console.warn("DB connection error in getProductsByIds, using fallbacks:", error);
    return FALLBACK_PRODUCTS.filter((p) => ids.includes(p.id));
  }
}
