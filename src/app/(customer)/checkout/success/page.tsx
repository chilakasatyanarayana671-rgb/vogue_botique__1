"use client";

import { useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import MainLayout from "@/components/layout/main-layout";
import { CheckCircle, Truck, Package, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";

function SuccessDetails() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber");
  const orderId = searchParams.get("orderId");
  const paymentMethod = searchParams.get("paymentMethod");
  const clearCart = useCart((state) => state.clearCart);

  // Clear cart upon loading the success screen
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 sm:py-24 text-center flex-grow flex flex-col items-center justify-center gap-6">
      <div className="h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shadow-inner">
        <CheckCircle className="h-10 w-10 animate-bounce" />
      </div>
      
      <div>
        <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Transaction Complete</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
          Thank you for your purchase!
        </h1>
        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto font-light leading-relaxed">
          Your order has been received. We have sent an email confirmation with invoice receipts.
        </p>
      </div>

      {orderNumber && (
        <div className="bg-secondary/20 border border-border/40 rounded-lg p-5 w-full max-w-md space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Order Number</span>
            <span className="font-bold text-foreground">{orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Payment Method</span>
            <span className="font-bold text-foreground">
              {paymentMethod === "COD" ? "Cash on Delivery (COD)" : "Credit Card"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Est. Delivery</span>
            <span className="font-semibold text-accent">3 - 5 Business Days</span>
          </div>
        </div>
      )}

      {/* Steps description */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md text-left text-xs opacity-90 mt-2">
        <div className="flex gap-3 p-3 bg-secondary/10 border border-border/30 rounded">
          <Package className="h-5 w-5 text-accent shrink-0" />
          <div>
            <h4 className="font-bold">Order Confirmed</h4>
            <p className="text-muted-foreground mt-0.5">We are preparing your items for packaging in our NYC warehouse.</p>
          </div>
        </div>
        <div className="flex gap-3 p-3 bg-secondary/10 border border-border/30 rounded">
          <Truck className="h-5 w-5 text-accent shrink-0" />
          <div>
            <h4 className="font-bold">Shipment Tracking</h4>
            <p className="text-muted-foreground mt-0.5">Once shipped, tracking logs will show in your customer dashboard.</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center max-w-md">
        {orderId && (
          <Link
            href={`/account/orders/${orderId}`}
            className="px-6 py-3 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-primary/95 transition-colors shadow-md flex items-center justify-center gap-1.5"
          >
            Track My Order
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
        <Link
          href="/shop"
          className="px-6 py-3 border border-border text-foreground font-semibold text-xs uppercase tracking-wider rounded-md hover:bg-secondary transition-all flex items-center justify-center gap-1.5"
        >
          <ShoppingBag className="h-4 w-4" />
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <MainLayout>
      <Suspense fallback={
        <div className="max-w-3xl mx-auto px-4 py-24 text-center text-xs">
          Loading checkout receipt...
        </div>
      }>
        <SuccessDetails />
      </Suspense>
    </MainLayout>
  );
}
