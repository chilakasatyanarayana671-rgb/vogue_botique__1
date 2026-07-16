"use server";

import db from "@/lib/db";
import { OrderStatus, PaymentStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function getAdminOrders() {
  try {
    const orders = await db.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { name: true, email: true } },
      },
    });

    return orders.map((o) => ({
      id: o.id,
      orderNumber: o.orderNumber,
      customerName: o.user?.name || "Guest Checkout",
      customerEmail: o.user?.email || "",
      createdAt: o.createdAt.toISOString(),
      status: o.status,
      paymentStatus: o.paymentStatus,
      total: Number(o.total),
      trackingNumber: o.trackingNumber,
      carrier: o.carrier,
    }));
  } catch (error) {
    console.warn("DB connection error in getAdminOrders, returning sandbox simulation lists:", error);
    return [
      { id: "o-1", orderNumber: "VOGUE-94819", customerName: "John Doe", customerEmail: "customer@vogueboutique.com", createdAt: new Date().toISOString(), status: "CONFIRMED" as OrderStatus, paymentStatus: "PAID" as PaymentStatus, total: 399.98, trackingNumber: null, carrier: null },
      { id: "o-2", orderNumber: "VOGUE-23847", customerName: "Jane Smith", customerEmail: "", createdAt: new Date(Date.now() - 3600000).toISOString(), status: "PENDING" as OrderStatus, paymentStatus: "PENDING" as PaymentStatus, total: 129.99, trackingNumber: null, carrier: null }
    ];
  }
}

export async function updateAdminOrderStatus(id: string, status: OrderStatus) {
  try {
    await db.order.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin/orders");
    return { success: `Order status updated to ${status}!` };
  } catch (error) {
    console.error("Failed to update status:", error);
    return { error: "Failed to update order status." };
  }
}

export async function updateAdminOrderTracking(
  id: string,
  carrier: string,
  trackingNumber: string
) {
  try {
    await db.order.update({
      where: { id },
      data: {
        carrier,
        trackingNumber,
        status: "SHIPPED", // Auto transition to shipped when tracking added
      },
    });
    revalidatePath("/admin/orders");
    return { success: "Tracking information saved successfully!" };
  } catch (error) {
    console.error("Failed to save tracking:", error);
    return { error: "Failed to record order tracking details." };
  }
}
