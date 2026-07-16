"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AccountLayout from "@/components/layout/account-layout";
import { getUserOrders } from "@/app/actions/orders";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag, Eye, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

export default function OrdersHistoryPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      const data = await getUserOrders();
      setOrders(data);
      setLoading(false);
    }
    loadOrders();
  }, []);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <AccountLayout>
      <div className="space-y-6">
        <div className="border-b border-border pb-5">
          <h1 className="text-xl font-bold tracking-tight text-foreground">Order History</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            View details and track all your previous purchases.
          </p>
        </div>

        {loading ? (
          <div className="space-y-4 pt-4">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse bg-secondary/10 border border-border/40 rounded-lg p-5 h-20" />
            ))}
          </div>
        ) : orders.length > 0 ? (
          <div className="border border-border/40 rounded-lg overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-semibold uppercase tracking-wider">
                    <th className="p-4">Order ID</th>
                    <th className="p-4">Date Placed</th>
                    <th className="p-4">Order Status</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Grand Total</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 font-medium">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-secondary/10 transition-colors">
                      <td className="p-4 font-bold text-foreground">{order.orderNumber}</td>
                      <td className="p-4 text-muted-foreground">{formatDate(order.createdAt)}</td>
                      <td className="p-4">
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide",
                            order.status === "PENDING" && "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900",
                            order.status === "CONFIRMED" && "bg-blue-50 text-blue-800 border border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900",
                            order.status === "PROCESSING" && "bg-cyan-50 text-cyan-800 border border-cyan-200 dark:bg-cyan-950/20 dark:text-cyan-400 dark:border-cyan-900",
                            order.status === "SHIPPED" && "bg-indigo-50 text-indigo-800 border border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900",
                            order.status === "DELIVERED" && "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900",
                            order.status === "CANCELLED" && "bg-rose-50 text-rose-800 border border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900"
                          )}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4">
                        <span
                          className={cn(
                            "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide",
                            order.paymentStatus === "PAID"
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900"
                              : "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900"
                          )}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="p-4 text-foreground font-semibold">
                        {formatPrice(order.total)}
                      </td>
                      <td className="p-4 text-right">
                        <Link
                          href={`/account/orders/${order.id}`}
                          className="inline-flex items-center gap-1 text-xs text-accent hover:underline font-semibold"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-secondary/10 border border-border/30 rounded-lg max-w-md mx-auto space-y-3">
            <ShoppingBag className="h-8 w-8 text-muted-foreground mx-auto" />
            <h3 className="font-semibold text-sm">No orders yet</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              When you purchase garments or accessories from our shop, they will show up here for tracking.
            </p>
            <Link
              href="/shop"
              className="inline-block px-5 py-2 bg-primary text-primary-foreground font-semibold text-[10px] uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
            >
              Shop Catalogue
            </Link>
          </div>
        )}
      </div>
    </AccountLayout>
  );
}
