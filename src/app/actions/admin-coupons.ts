"use server";

import db from "@/lib/db";
import { CouponSchema } from "@/schemas";
import { DiscountType } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function getAdminCoupons() {
  try {
    return await db.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.warn("DB connection error in getAdminCoupons, returning fallbacks:", error);
    return [
      { id: "c-1", code: "WELCOME10", discountType: "PERCENT" as DiscountType, value: 10.0, minOrderValue: 50.0, maxDiscount: 20.0, usageLimit: 500, usagesCount: 14, startDate: new Date("2026-01-01"), endDate: new Date("2027-12-31"), isActive: true },
      { id: "c-2", code: "VOGUE50", discountType: "FIXED" as DiscountType, value: 50.0, minOrderValue: 200.0, maxDiscount: null, usageLimit: 100, usagesCount: 4, startDate: new Date("2026-01-01"), endDate: new Date("2027-12-31"), isActive: true }
    ];
  }
}

export async function createAdminCoupon(values: any) {
  const validatedFields = CouponSchema.safeParse(values);
  if (!validatedFields.success) return { error: "Invalid coupon validation parameters." };

  const data = validatedFields.data;

  try {
    const codeTaken = await db.coupon.findUnique({ where: { code: data.code.toUpperCase() } });
    if (codeTaken) return { error: "Coupon code already exists." };

    const coupon = await db.coupon.create({
      data: {
        code: data.code.toUpperCase(),
        discountType: data.discountType,
        value: data.value,
        minOrderValue: data.minOrderValue || null,
        maxDiscount: data.maxDiscount || null,
        usageLimit: data.usageLimit || null,
        perUserLimit: data.perUserLimit,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        isActive: data.isActive,
      },
    });

    revalidatePath("/admin/coupons");
    return { success: "Coupon code created successfully!", coupon };
  } catch (error) {
    console.error("Failed to create coupon:", error);
    return { error: "Failed to save coupon code in database." };
  }
}

export async function deleteAdminCoupon(id: string) {
  try {
    await db.coupon.delete({
      where: { id },
    });
    revalidatePath("/admin/coupons");
    return { success: "Coupon code deleted successfully!" };
  } catch (error) {
    console.error("Failed to delete coupon:", error);
    return { error: "Failed to delete the coupon." };
  }
}
