"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import AccountLayout from "@/components/layout/account-layout";
import { getOrderDetails } from "@/app/actions/orders";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft, Truck, PackageCheck, ClipboardCheck, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrderDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  const { id } = use(params);
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrder() {
      setLoading(true);
      const data = await getOrderDetails(id);
      setOrder(data);
      setLoading(false);
    }
    loadOrder();
  }, [id]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Determine Stepper Active States
  const getStepState = (step: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED") => {
    if (!order) return "upcoming";
    const statusOrder = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];
    
    // Normalize step matching for dashboard ease
    const currentIdx = statusOrder.indexOf(order.status);
    let stepIdx = statusOrder.indexOf(step);
    if (step === "PROCESSING" && order.status === "CONFIRMED") stepIdx = currentIdx; // merge CONFIRMED with PROCESSING step visual

    if (currentIdx >= stepIdx) {
      return currentIdx === stepIdx ? "active" : "complete";
    }
    return "upcoming";
  };

  return (
    <AccountLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-border pb-5 flex justify-between items-center">
          <div>
            <Link
              href="/account/orders"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground font-semibold mb-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Orders
            </Link>
            <h1 className="text-xl font-bold tracking-tight text-foreground">
              {order ? `Order ${order.orderNumber}` : "Order Details"}
            </h1>
            {order && <p className="text-xs text-muted-foreground mt-0.5">Placed on {formatDate(order.createdAt)}</p>}
          </div>
          {order && (
            <span
              className={cn(
                "px-3 py-1 rounded text-xs font-bold uppercase tracking-wider border",
                order.status === "DELIVERED"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900"
                  : "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900"
              )}
            >
              {order.status}
            </span>
          )}
        </div>

        {loading ? (
          <div className="space-y-6 pt-4">
            <div className="animate-pulse bg-secondary/15 h-32 rounded-lg border border-border/40" />
            <div className="animate-pulse bg-secondary/15 h-64 rounded-lg border border-border/40" />
          </div>
        ) : order ? (
          <div className="space-y-8">
            {/* 1. Stepper Progress Tracker */}
            <div className="bg-secondary/10 border border-border/40 p-6 rounded-lg shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-6">
                Delivery Tracker
              </h3>
              
              <div className="flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-2 relative">
                {/* Horizontal progress bar line (desktop) */}
                <div className="hidden sm:block absolute top-4 left-10 right-10 h-0.5 bg-border -z-10" />

                {/* Stepper items */}
                {[
                  { key: "PENDING", label: "Placed", desc: "Received by Vogue", icon: ClipboardCheck },
                  { key: "PROCESSING", label: "Processing", desc: "Packaging items", icon: PackageCheck },
                  { key: "SHIPPED", label: "Shipped", desc: order.carrier ? `${order.carrier} #${order.trackingNumber || ""}` : "On the way", icon: Truck },
                  { key: "DELIVERED", label: "Delivered", desc: "Enjoy your style", icon: Award },
                ].map((step, idx) => {
                  const state = getStepState(step.key as any);
                  return (
                    <div key={step.label} className="flex sm:flex-col items-center gap-3 sm:gap-2 text-left sm:text-center w-full max-w-xs z-10">
                      <div
                        className={cn(
                          "h-9 w-9 rounded-full flex items-center justify-center border font-bold text-sm transition-colors shrink-0",
                          state === "complete" && "bg-primary border-primary text-primary-foreground",
                          state === "active" && "bg-accent border-accent text-accent-foreground ring-4 ring-accent/20",
                          state === "upcoming" && "bg-background border-border text-muted-foreground"
                        )}
                      >
                        <step.icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-foreground tracking-tight leading-none sm:mt-1">{step.label}</h4>
                        <p className="text-[10px] text-muted-foreground mt-0.5 font-light leading-none truncate max-w-[150px]">{step.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2. Order Items Snapshot */}
            <div className="border border-border/40 rounded-lg overflow-hidden shadow-sm bg-card">
              <div className="bg-secondary/20 p-4 border-b border-border font-bold text-xs uppercase tracking-wider">
                Order Items
              </div>
              <div className="divide-y divide-border/40">
                {order.items.map((item: any) => (
                  <div key={item.id} className="p-4 flex gap-4 text-xs font-semibold">
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-foreground">{item.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">SKU: {item.sku}</p>
                      <p className="text-xs text-muted-foreground font-light">{item.variantInfo}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-bold text-foreground">{formatPrice(item.price * item.quantity)}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 font-light">
                        {formatPrice(item.price)} x {item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Address and Summary split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Addresses details */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-secondary/5 border border-border/30 rounded-lg p-5 text-xs">
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-muted-foreground mb-2">Shipping Address</h4>
                  <p className="font-bold text-foreground">
                    {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                  </p>
                  {order.shippingAddress.company && <p className="text-muted-foreground">{order.shippingAddress.company}</p>}
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    {order.shippingAddress.addressLine1}
                    {order.shippingAddress.addressLine2 && `, ${order.shippingAddress.addressLine2}`}
                    <br />
                    {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
                    <br />
                    {order.shippingAddress.country}
                  </p>
                  <p className="text-muted-foreground mt-2">Phone: {order.shippingAddress.phone}</p>
                </div>

                <div>
                  <h4 className="font-bold uppercase tracking-wider text-muted-foreground mb-2">Billing Address</h4>
                  <p className="font-bold text-foreground">
                    {order.billingAddress.firstName} {order.billingAddress.lastName}
                  </p>
                  {order.billingAddress.company && <p className="text-muted-foreground">{order.billingAddress.company}</p>}
                  <p className="text-muted-foreground mt-1 leading-relaxed">
                    {order.billingAddress.addressLine1}
                    {order.billingAddress.addressLine2 && `, ${order.billingAddress.addressLine2}`}
                    <br />
                    {order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.postalCode}
                    <br />
                    {order.billingAddress.country}
                  </p>
                  <p className="text-muted-foreground mt-2">Phone: {order.billingAddress.phone}</p>
                </div>
              </div>

              {/* Invoiced Totals */}
              <div className="bg-secondary/15 border border-border/40 rounded-lg p-5 text-xs flex flex-col justify-between">
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-muted-foreground mb-4 border-b border-border/40 pb-2">
                    Invoice Summary
                  </h4>
                  
                  <div className="space-y-2 font-medium">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-bold text-foreground">{formatPrice(order.subtotal)}</span>
                    </div>
                    {order.discount > 0 && (
                      <div className="flex justify-between text-emerald-600">
                        <span>Discount Applied</span>
                        <span>-{formatPrice(order.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping Fee</span>
                      <span className="font-bold text-foreground">
                        {order.shippingFee === 0 ? "Free" : formatPrice(order.shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Taxes (8.25%)</span>
                      <span className="font-bold text-foreground">{formatPrice(order.tax)}</span>
                    </div>
                    <div className="flex justify-between border-t border-border/45 pt-3 mt-3 text-sm font-extrabold text-foreground">
                      <span>Total Paid</span>
                      <span>{formatPrice(order.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border/40 pt-4 mt-6 text-[10px] text-muted-foreground">
                  <span className="block">Payment via: {order.payments[0]?.provider || "MOCK_GATEWAY"}</span>
                  {order.payments[0]?.transactionId && (
                    <span className="block truncate mt-0.5">ID: {order.payments[0].transactionId}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>Order not found or you do not have permission to view this order details.</p>
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
