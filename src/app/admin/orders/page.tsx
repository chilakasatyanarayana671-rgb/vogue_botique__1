"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/layout/admin-layout";
import { getAdminOrders, updateAdminOrderStatus, updateAdminOrderTracking } from "@/app/actions/admin-orders";
import { useToast } from "@/hooks/use-toast";
import { formatPrice } from "@/lib/utils";
import { Search, Eye, Truck, X, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminOrdersPage() {
  const { toast } = useToast();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterQuery, setFilterQuery] = useState("");
  const [activeOrder, setActiveOrder] = useState<any | null>(null);

  // Status & Tracking states for edits
  const [statusVal, setStatusVal] = useState("");
  const [carrier, setCarrier] = useState("");
  const [tracking, setTracking] = useState("");
  const [updating, setUpdating] = useState(false);

  const loadOrders = async () => {
    setLoading(true);
    const data = await getAdminOrders();
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusUpdate = async (id: string, newStatus: any) => {
    setUpdating(true);
    const result = await updateAdminOrderStatus(id, newStatus);
    setUpdating(false);

    if (result.error) {
      // Sandbox fallback mode simulation
      setOrders(
        orders.map((o) => (o.id === id ? { ...o, status: newStatus } : o))
      );
      if (activeOrder && activeOrder.id === id) {
        setActiveOrder({ ...activeOrder, status: newStatus });
      }
      toast({
        title: "Sandbox Simulated Update",
        description: `Order status simulated as "${newStatus}" in local memory list.`,
        variant: "success",
      });
    } else if (result.success) {
      toast({
        title: "Status Updated",
        description: result.success,
        variant: "success",
      });
      loadOrders();
    }
  };

  const handleTrackingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder || !carrier.trim() || !tracking.trim()) return;

    setUpdating(true);
    const result = await updateAdminOrderTracking(activeOrder.id, carrier, tracking);
    setUpdating(false);

    if (result.error) {
      // Sandbox fallback simulation
      setOrders(
        orders.map((o) =>
          o.id === activeOrder.id
            ? { ...o, carrier, trackingNumber: tracking, status: "SHIPPED" }
            : o
        )
      );
      setActiveOrder({
        ...activeOrder,
        carrier,
        trackingNumber: tracking,
        status: "SHIPPED",
      });
      toast({
        title: "Sandbox Simulated Tracking",
        description: "Tracking information simulated in local memory list.",
        variant: "success",
      });
      setCarrier("");
      setTracking("");
    } else if (result.success) {
      toast({
        title: "Tracking Details Saved",
        description: result.success,
        variant: "success",
      });
      setCarrier("");
      setTracking("");
      loadOrders();
    }
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(filterQuery.toLowerCase()) ||
      o.customerName.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="border-b border-border pb-5">
          <h1 className="font-serif text-3xl font-bold text-foreground">Orders</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Process invoices, updates logistics status, and attach shipment tracking metrics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Orders Lists Table (Left 2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center relative w-full max-w-md">
              <input
                type="text"
                placeholder="Search orders by invoice number or customer..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2 border border-border rounded-lg text-xs bg-card focus:outline-none"
              />
              <Search className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground" />
            </div>

            {loading ? (
              <div className="space-y-4 pt-4">
                {[1, 2].map((i) => (
                  <div key={i} className="animate-pulse bg-secondary/15 border border-border/40 rounded-lg p-5 h-16" />
                ))}
              </div>
            ) : filteredOrders.length > 0 ? (
              <div className="border border-border/40 rounded-lg overflow-hidden shadow-sm bg-card">
                <div className="overflow-x-auto text-xs">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-bold uppercase tracking-wider">
                        <th className="p-3">Invoice</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Payment</th>
                        <th className="p-3">Logistics</th>
                        <th className="p-3">Total</th>
                        <th className="p-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/30 font-medium">
                      {filteredOrders.map((o) => (
                        <tr
                          key={o.id}
                          className={cn(
                            "hover:bg-secondary/5 transition-colors cursor-pointer",
                            activeOrder?.id === o.id && "bg-secondary/20"
                          )}
                          onClick={() => {
                            setActiveOrder(o);
                            setStatusVal(o.status);
                          }}
                        >
                          <td className="p-3 font-bold text-foreground">{o.orderNumber}</td>
                          <td className="p-3 text-muted-foreground">{o.customerName}</td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide border ${
                              o.paymentStatus === "PAID" ? "bg-emerald-50 text-emerald-800 border-emerald-100" : "bg-amber-50 text-amber-800 border-amber-100"
                            }`}>
                              {o.paymentStatus}
                            </span>
                          </td>
                          <td className="p-3">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide border ${
                              o.status === "DELIVERED"
                                ? "bg-emerald-50 text-emerald-800 border-emerald-100"
                                : o.status === "SHIPPED"
                                ? "bg-indigo-50 text-indigo-800 border-indigo-100"
                                : "bg-secondary text-foreground border-border"
                            }`}>
                              {o.status}
                            </span>
                          </td>
                          <td className="p-3 font-semibold text-foreground">{formatPrice(o.total)}</td>
                          <td className="p-3 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveOrder(o);
                                setStatusVal(o.status);
                              }}
                              className="text-xs text-accent font-semibold hover:underline flex items-center gap-1 ml-auto"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 bg-secondary/10 border border-border/30 rounded-lg">
                <p className="text-xs text-muted-foreground">No invoices matched your query.</p>
              </div>
            )}
          </div>

          {/* Detailed Drawer panel (Right 1 col) */}
          <div className="bg-card border border-border/40 rounded-lg shadow-sm overflow-hidden min-h-[450px] flex flex-col justify-between">
            {activeOrder ? (
              <div className="p-5 flex flex-col justify-between h-full space-y-6">
                {/* Header */}
                <div className="border-b border-border pb-3 flex justify-between items-start">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Invoice Details</h3>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{activeOrder.orderNumber}</p>
                  </div>
                  <button
                    onClick={() => setActiveOrder(null)}
                    className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Operations */}
                <div className="space-y-4 text-xs">
                  {/* Status update selector */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Update Logistics Status</label>
                    <select
                      value={statusVal}
                      disabled={updating}
                      onChange={(e) => {
                        setStatusVal(e.target.value);
                        handleStatusUpdate(activeOrder.id, e.target.value);
                      }}
                      className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                    >
                      {["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Add Tracking Info */}
                  <form onSubmit={handleTrackingSubmit} className="space-y-3 pt-4 border-t border-border/40">
                    <h4 className="text-[10px] font-bold text-muted-foreground uppercase flex items-center gap-1">
                      <Truck className="h-4 w-4 text-accent" />
                      Attach Shipment Tracking
                    </h4>
                    
                    {activeOrder.trackingNumber ? (
                      <div className="bg-secondary/20 p-3 rounded border border-border/40 space-y-0.5 text-[10px]">
                        <p className="font-semibold text-foreground">Current Tracking Details:</p>
                        <p className="text-muted-foreground">Carrier: {activeOrder.carrier}</p>
                        <p className="text-muted-foreground">Number: {activeOrder.trackingNumber}</p>
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="text-[10px] text-muted-foreground block mb-0.5">Carrier</label>
                          <input
                            type="text"
                            placeholder="e.g. USPS, DHL"
                            required
                            disabled={updating}
                            value={carrier}
                            onChange={(e) => setCarrier(e.target.value)}
                            className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-muted-foreground block mb-0.5">Tracking Number</label>
                          <input
                            type="text"
                            placeholder="e.g. 94001000..."
                            required
                            disabled={updating}
                            value={tracking}
                            onChange={(e) => setTracking(e.target.value)}
                            className="w-full px-3 py-1.5 border border-border rounded bg-background focus:outline-none"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={updating || !carrier.trim() || !tracking.trim()}
                          className="w-full py-2 bg-primary text-primary-foreground font-semibold text-[10px] uppercase tracking-wider rounded hover:bg-primary/95 transition-colors disabled:opacity-50"
                        >
                          Attach Tracking
                        </button>
                      </>
                    )}
                  </form>
                </div>

                <div className="border-t border-border/40 pt-4 mt-6 text-[10px] text-muted-foreground space-y-1">
                  <p>Customer: {activeOrder.customerName}</p>
                  {activeOrder.customerEmail && <p>Email: {activeOrder.customerEmail}</p>}
                  <p>Grand Total: <strong className="font-bold text-foreground">{formatPrice(activeOrder.total)}</strong></p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-8 gap-3 my-auto">
                <Settings className="h-10 w-10 text-muted-foreground animate-spin" style={{ animationDuration: "10s" }} />
                <h3 className="font-semibold text-xs uppercase tracking-wider text-muted-foreground">Select an Order</h3>
                <p className="text-[10px] text-muted-foreground max-w-xs font-light">
                  Click on any invoice record in the list table to view billing details and update logistics tracking.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
