"use server";

import db from "@/lib/db";

export async function validateCoupon(code: string, subtotal: number) {
  if (!code) return { error: "Please enter a coupon code." };

  try {
    const coupon = await db.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      // In-memory fallbacks if database is down or empty during development
      const fallbackCoupons = [
        { code: "WELCOME10", discountType: "PERCENT", value: 10, minOrderValue: 50, maxDiscount: 20, isActive: true },
        { code: "VOGUE50", discountType: "FIXED", value: 50, minOrderValue: 200, maxDiscount: null, isActive: true }
      ];
      const match = fallbackCoupons.find((c) => c.code === code.toUpperCase());
      if (match) {
        if (subtotal < (match.minOrderValue || 0)) {
          return { error: `Minimum order value for this coupon is $${match.minOrderValue}.` };
        }
        return { success: true, coupon: match };
      }
      return { error: "Invalid coupon code." };
    }

    const now = new Date();

    if (!coupon.isActive) {
      return { error: "This coupon code is inactive." };
    }

    if (coupon.startDate > now) {
      return { error: "This coupon is not active yet." };
    }

    if (coupon.endDate < now) {
      return { error: "This coupon has expired." };
    }

    if (coupon.usageLimit !== null && coupon.usagesCount >= coupon.usageLimit) {
      return { error: "This coupon has reached its usage limit." };
    }

    if (coupon.minOrderValue !== null && subtotal < Number(coupon.minOrderValue)) {
      return { error: `Minimum order value to use this coupon is $${Number(coupon.minOrderValue).toFixed(2)}.` };
    }

    return {
      success: true,
      coupon: {
        code: coupon.code,
        discountType: coupon.discountType,
        value: Number(coupon.value),
        minOrderValue: coupon.minOrderValue ? Number(coupon.minOrderValue) : null,
        maxDiscount: coupon.maxDiscount ? Number(coupon.maxDiscount) : null,
      },
    };
  } catch (error) {
    console.warn("DB connection error in validateCoupon, using fallback matching:", error);
    const fallbackCoupons = [
      { code: "WELCOME10", discountType: "PERCENT", value: 10, minOrderValue: 50, maxDiscount: 20, isActive: true },
      { code: "VOGUE50", discountType: "FIXED", value: 50, minOrderValue: 200, maxDiscount: null, isActive: true }
    ];
    const match = fallbackCoupons.find((c) => c.code === code.toUpperCase());
    if (match) {
      if (subtotal < (match.minOrderValue || 0)) {
        return { error: `Minimum order value for this coupon is $${match.minOrderValue}.` };
      }
      return { success: true, coupon: match };
    }
    return { error: "Invalid coupon code." };
  }
}
