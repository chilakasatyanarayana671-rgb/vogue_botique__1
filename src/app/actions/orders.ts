"use server";

import db from "@/lib/db";
import { auth } from "@/lib/auth";

export async function getUserOrders() {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return [];

  try {
    const orders = await db.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });

    return orders.map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      createdAt: order.createdAt.toISOString(),
      status: order.status,
      paymentStatus: order.paymentStatus,
      total: Number(order.total),
    }));
  } catch (error) {
    console.warn("DB connection error in getUserOrders, returning empty fallback list:", error);
    return [];
  }
}

export async function getOrderDetails(orderId: string) {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) return null;

  try {
    const order = await db.order.findFirst({
      where: { id: orderId, userId },
      include: {
        items: true,
        payments: true,
      },
    });

    if (!order) return null;

    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      paymentStatus: order.paymentStatus,
      currency: order.currency,
      subtotal: Number(order.subtotal),
      discount: Number(order.discount),
      shippingFee: Number(order.shippingFee),
      tax: Number(order.tax),
      total: Number(order.total),
      trackingNumber: order.trackingNumber,
      carrier: order.carrier,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      // Address snapshots
      shippingAddress: {
        firstName: order.shippingFirstName,
        lastName: order.shippingLastName,
        company: order.shippingCompany,
        addressLine1: order.shippingAddressLine1,
        addressLine2: order.shippingAddressLine2,
        city: order.shippingCity,
        state: order.shippingState,
        postalCode: order.shippingPostalCode,
        country: order.shippingCountry,
        phone: order.shippingPhone,
      },
      billingAddress: {
        firstName: order.billingFirstName,
        lastName: order.billingLastName,
        company: order.billingCompany,
        addressLine1: order.billingAddressLine1,
        addressLine2: order.billingAddressLine2,
        city: order.billingCity,
        state: order.billingState,
        postalCode: order.billingPostalCode,
        country: order.billingCountry,
        phone: order.billingPhone,
      },
      items: order.items.map((item) => ({
        id: item.id,
        name: item.name,
        sku: item.sku,
        variantInfo: item.variantInfo,
        price: Number(item.price),
        quantity: item.quantity,
      })),
      payments: order.payments.map((p) => ({
        id: p.id,
        provider: p.provider,
        transactionId: p.transactionId,
        amount: Number(p.amount),
        status: p.status,
        createdAt: p.createdAt.toISOString(),
      })),
    };
  } catch (error) {
    console.error("Failed to query order details:", error);
    return null;
  }
}
