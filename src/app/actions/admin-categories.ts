"use server";

import db from "@/lib/db";
import { CategorySchema } from "@/schemas";
import { revalidatePath } from "next/cache";

export async function getAdminCategories() {
  try {
    return await db.category.findMany({
      orderBy: { name: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    });
  } catch (error) {
    console.warn("DB connection error in getAdminCategories, returning fallbacks:", error);
    return [
      { id: "cat-1", name: "Men", slug: "men", description: "Premium menswear.", image: null, _count: { products: 7 } },
      { id: "cat-2", name: "Women", slug: "women", description: "Sophisticated womenswear.", image: null, _count: { products: 8 } },
      { id: "cat-3", name: "Accessories", slug: "accessories", description: "Exquisite bags and jewelry.", image: null, _count: { products: 5 } }
    ];
  }
}

export async function createAdminCategory(values: any) {
  const validatedFields = CategorySchema.safeParse(values);
  if (!validatedFields.success) return { error: "Invalid category fields." };

  const { name, slug, description, image } = validatedFields.data;

  try {
    const slugTaken = await db.category.findUnique({ where: { slug } });
    if (slugTaken) return { error: "Category slug already exists." };

    const category = await db.category.create({
      data: {
        name,
        slug,
        description: description || null,
        image: image || null,
      },
    });

    revalidatePath("/admin/categories");
    return { success: "Category created successfully!", category };
  } catch (error) {
    console.error("Failed to create category:", error);
    return { error: "Failed to save category in PostgreSQL database." };
  }
}

export async function deleteAdminCategory(id: string) {
  try {
    await db.category.delete({
      where: { id },
    });
    revalidatePath("/admin/categories");
    return { success: "Category deleted successfully!" };
  } catch (error) {
    console.error("Failed to delete category:", error);
    return { error: "Failed to delete the category. Make sure it contains no products." };
  }
}
