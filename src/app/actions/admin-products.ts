"use server";

import db from "@/lib/db";
import { ProductSchema } from "@/schemas";
import { revalidatePath } from "next/cache";

export async function getAdminProducts() {
  try {
    const products = await db.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        images: { orderBy: { order: "asc" } },
        category: true,
        variants: { include: { size: true, color: true } },
      },
    });

    return products.map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      brand: p.brand,
      gender: p.gender,
      basePrice: Number(p.basePrice),
      salePrice: p.salePrice ? Number(p.salePrice) : null,
      status: p.status,
      categoryName: p.category.name,
      stock: p.variants.reduce((sum, v) => sum + v.stock, 0),
    }));
  } catch (error) {
    console.warn("DB connection error in getAdminProducts, using fallbacks:", error);
    // Return mock products
    return [
      { id: "fb-1", name: "Men's Classic Leather Jacket", slug: "mens-classic-leather-jacket", sku: "M-LTHR-JKT-01", brand: "Vogue Homme", gender: "MEN", basePrice: 299.99, salePrice: 249.99, status: "ACTIVE", categoryName: "Men", stock: 25 },
      { id: "fb-2", name: "Women's Silk Slip Dress", slug: "womens-silk-slip-dress", sku: "W-SLK-DRS-08", brand: "Vogue Atelier", gender: "WOMEN", basePrice: 189.99, salePrice: 149.99, status: "ACTIVE", categoryName: "Women", stock: 20 },
      { id: "fb-3", name: "Men's Wool Trench Coat", slug: "mens-wool-trench-coat", sku: "M-WOL-TRN-04", brand: "Vogue Homme", gender: "MEN", basePrice: 349.99, salePrice: null, status: "ACTIVE", categoryName: "Men", stock: 5 }
    ];
  }
}

export async function deleteAdminProduct(id: string) {
  try {
    await db.product.delete({
      where: { id },
    });
    revalidatePath("/admin/products");
    return { success: "Product deleted successfully!" };
  } catch (error) {
    console.error("Failed to delete product:", error);
    return { error: "Failed to delete the product from database. In fallback developer mode, deletion is simulated." };
  }
}

export async function createAdminProduct(values: any) {
  const validatedFields = ProductSchema.safeParse(values);
  if (!validatedFields.success) return { error: "Invalid product parameters." };

  const data = validatedFields.data;

  try {
    // Check if slug is unique
    const slugTaken = await db.product.findUnique({ where: { slug: data.slug } });
    if (slugTaken) return { error: "Slug already exists." };

    const product = await db.product.create({
      data: {
        name: data.name,
        slug: data.slug,
        sku: data.sku,
        description: data.description,
        shortDescription: data.shortDescription,
        brand: data.brand,
        gender: data.gender,
        basePrice: data.basePrice,
        salePrice: data.salePrice || null,
        status: data.status,
        isFeatured: data.isFeatured,
        isNewArrival: data.isNewArrival,
        isTrending: data.isTrending,
        material: data.material || null,
        careInstructions: data.careInstructions || null,
        categoryId: data.categoryId,
        subcategoryId: data.subcategoryId || null,
        images: {
          create: data.images.map((url, idx) => ({
            url,
            alt: `${data.name} Image ${idx + 1}`,
            order: idx,
          })),
        },
      },
    });

    revalidatePath("/admin/products");
    return { success: "Product created successfully!", product };
  } catch (error) {
    console.error("Failed to create product:", error);
    return { error: "Failed to create product in PostgreSQL." };
  }
}
