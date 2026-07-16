import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import db from "@/lib/db";
import { PaymentStatus, OrderStatus } from "@prisma/client";

export async function POST(req: Request) {
  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return new NextResponse("Stripe signature is missing", { status: 400 });
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET || "whsec_mock"
    );
  } catch (error: any) {
    console.error("Webhook signature verification failed:", error.message);
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as any;

  // Handle successful payments
  if (event.type === "payment_intent.succeeded") {
    const orderId = session.metadata?.orderId;

    if (!orderId) {
      return new NextResponse("Webhook error: missing orderId in metadata", { status: 400 });
    }

    try {
      // Find matching order
      const order = await db.order.findUnique({
        where: { id: orderId },
        include: { items: true },
      });

      if (!order) {
        return new NextResponse("Order not found", { status: 404 });
      }

      // Check if order is already processed
      if (order.paymentStatus === PaymentStatus.PAID) {
        return new NextResponse("Order already marked as paid", { status: 200 });
      }

      // Update Order Status and Payment Status in a database transaction to prevent race conditions
      await db.$transaction(async (tx) => {
        // Mark order as Paid
        await tx.order.update({
          where: { id: orderId },
          data: {
            paymentStatus: PaymentStatus.PAID,
            status: OrderStatus.CONFIRMED,
          },
        });

        // Record payment transaction
        await tx.payment.create({
          data: {
            orderId: order.id,
            provider: "STRIPE",
            transactionId: session.id,
            amount: Number(order.total),
            currency: order.currency,
            status: PaymentStatus.PAID,
            rawResponse: JSON.stringify(session),
          },
        });

        // Deduct inventory levels
        for (const item of order.items) {
          if (item.variantId) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: {
                stock: {
                  decrement: item.quantity,
                },
              },
            });
          }
        }
      });

      console.log(`Order ${order.orderNumber} successfully finalized via webhook.`);
    } catch (err) {
      console.error("Database update failed in stripe webhook:", err);
      return new NextResponse("Database update failed", { status: 500 });
    }
  }

  return new NextResponse(null, { status: 200 });
}
