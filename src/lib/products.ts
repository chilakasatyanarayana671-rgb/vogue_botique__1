import db from "./db";
import { FALLBACK_PRODUCTS, FALLBACK_CATEGORIES, FallbackProduct } from "./fallbacks";

// Helper to convert database Decimal to standard number
const serializeProduct = (product: any): FallbackProduct => {
  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    sku: product.sku,
    description: product.description,
    shortDescription: product.shortDescription,
    brand: product.brand,
    gender: product.gender,
    basePrice: Number(product.basePrice),
    salePrice: product.salePrice ? Number(product.salePrice) : null,
    currency: product.currency,
    status: product.status,
    isFeatured: product.isFeatured,
    isNewArrival: product.isNewArrival,
    isTrending: product.isTrending,
    material: product.material || "",
    careInstructions: product.careInstructions || "",
    images: product.images.map((img: any) => ({
      url: img.url,
      alt: img.alt || undefined,
    })),
    variants: product.variants.map((v: any) => ({
      id: v.id,
      sku: v.sku,
      stock: v.stock,
      price: v.price ? Number(v.price) : undefined,
      size: { name: v.size.name, value: v.size.value },
      color: { name: v.color.name, hexValue: v.color.hexValue },
    })),
  };
};

export async function getCategories() {
  try {
    const categories = await db.category.findMany({
      orderBy: { name: "asc" },
    });
    if (categories.length === 0) return FALLBACK_CATEGORIES;
    return categories;
  } catch (error) {
    console.warn("DB connection error in getCategories, using fallbacks:", error);
    return FALLBACK_CATEGORIES;
  }
}

export async function getFeaturedProducts(): Promise<FallbackProduct[]> {
  try {
    const products = await db.product.findMany({
      where: { isFeatured: true, status: "ACTIVE" },
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
      take: 6,
    });
    if (products.length === 0) return FALLBACK_PRODUCTS.filter(p => p.isFeatured);
    return products.map(serializeProduct);
  } catch (error) {
    console.warn("DB connection error in getFeaturedProducts, using fallbacks:", error);
    return FALLBACK_PRODUCTS.filter(p => p.isFeatured);
  }
}

export async function getNewArrivals(): Promise<FallbackProduct[]> {
  try {
    const products = await db.product.findMany({
      where: { isNewArrival: true, status: "ACTIVE" },
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
      take: 4,
    });
    if (products.length === 0) return FALLBACK_PRODUCTS.filter(p => p.isNewArrival);
    return products.map(serializeProduct);
  } catch (error) {
    console.warn("DB connection error in getNewArrivals, using fallbacks:", error);
    return FALLBACK_PRODUCTS.filter(p => p.isNewArrival);
  }
}

export async function getTrendingProducts(): Promise<FallbackProduct[]> {
  try {
    const products = await db.product.findMany({
      where: { isTrending: true, status: "ACTIVE" },
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
      take: 4,
    });
    if (products.length === 0) return FALLBACK_PRODUCTS.filter(p => p.isTrending);
    return products.map(serializeProduct);
  } catch (error) {
    console.warn("DB connection error in getTrendingProducts, using fallbacks:", error);
    return FALLBACK_PRODUCTS.filter(p => p.isTrending);
  }
}

export async function getProductBySlug(slug: string): Promise<FallbackProduct | null> {
  try {
    const product = await db.product.findUnique({
      where: { slug },
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
    });
    if (!product) {
      const fb = FALLBACK_PRODUCTS.find((p) => p.slug === slug);
      return fb || null;
    }
    return serializeProduct(product);
  } catch (error) {
    console.warn(`DB connection error in getProductBySlug(${slug}), using fallbacks:`, error);
    const fb = FALLBACK_PRODUCTS.find((p) => p.slug === slug);
    return fb || null;
  }
}

export async function queryProducts(params: {
  query?: string;
  category?: string;
  gender?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
}): Promise<FallbackProduct[]> {
  try {
    const { query, category, gender, minPrice, maxPrice, sortBy } = params;

    const where: any = { status: "ACTIVE" };

    if (query) {
      where.OR = [
        { name: { contains: query, mode: "insensitive" } },
        { brand: { contains: query, mode: "insensitive" } },
        { description: { contains: query, mode: "insensitive" } },
      ];
    }

    if (category && category !== "all") {
      where.category = { slug: category };
    }

    if (gender && gender !== "all") {
      where.gender = gender.toUpperCase();
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      where.basePrice = {};
      if (minPrice !== undefined) where.basePrice.gte = minPrice;
      if (maxPrice !== undefined) where.basePrice.lte = maxPrice;
    }

    const orderBy: any = {};
    if (sortBy === "price-low") {
      orderBy.basePrice = "asc";
    } else if (sortBy === "price-high") {
      orderBy.basePrice = "desc";
    } else if (sortBy === "newest") {
      orderBy.createdAt = "desc";
    } else {
      // Default / Popularity
      orderBy.isTrending = "desc";
    }

    const products = await db.product.findMany({
      where,
      orderBy,
      include: {
        images: { orderBy: { order: "asc" } },
        variants: { include: { size: true, color: true } },
      },
    });

    if (products.length === 0 && (query || category || gender)) {
      // Apply filters on fallbacks
      let filtered = [...FALLBACK_PRODUCTS];
      if (query) {
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.brand.toLowerCase().includes(query.toLowerCase())
        );
      }
      if (category && category !== "all") {
        // Mock simple check since categories are Men, Women, Accessories
        filtered = filtered.filter(
          (p) => p.gender.toLowerCase() === category.toLowerCase() || category.toLowerCase() === "accessories" && p.slug.includes("bag") || p.slug.includes("glass") || p.slug.includes("hoops") || p.slug.includes("watch")
        );
      }
      if (gender && gender !== "all") {
        filtered = filtered.filter((p) => p.gender === gender.toUpperCase());
      }
      if (sortBy === "price-low") {
        filtered.sort((a, b) => (a.salePrice || a.basePrice) - (b.salePrice || b.basePrice));
      } else if (sortBy === "price-high") {
        filtered.sort((a, b) => (b.salePrice || b.basePrice) - (a.salePrice || a.basePrice));
      }
      return filtered;
    }

    return products.map(serializeProduct);
  } catch (error) {
    console.warn("DB connection error in queryProducts, using fallbacks:", error);
    // Simple filter simulation on fallbacks
    let filtered = [...FALLBACK_PRODUCTS];
    if (params.query) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(params.query!.toLowerCase())
      );
    }
    if (params.gender && params.gender !== "all") {
      filtered = filtered.filter((p) => p.gender === params.gender!.toUpperCase());
    }
    return filtered;
  }
}
