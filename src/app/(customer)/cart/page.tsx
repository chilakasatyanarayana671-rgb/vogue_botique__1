"use client";

import { useState } from "react";
import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { useCart } from "@/hooks/use-cart";
import { validateCoupon } from "@/app/actions/coupons";
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, Percent } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export default function CartPage() {
  const { toast } = useToast();
  const { items, coupon, updateQuantity, removeItem, applyCoupon, getTotals } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [validating, setValidating] = useState(false);

  const { subtotal, discount, shipping, tax, total } = getTotals();

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setValidating(true);
    const result = await validateCoupon(couponCode, subtotal);
    setValidating(false);

    if (result.error) {
      toast({
        title: "Coupon Error",
        description: result.error,
        variant: "destructive",
      });
    } else if (result.success && result.coupon) {
      applyCoupon(result.coupon as any);
      toast({
        title: "Coupon Applied",
        description: `Promo code "${result.coupon.code}" successfully applied!`,
        variant: "success",
      });
      setCouponCode("");
    }
  };

  const handleRemoveCoupon = () => {
    applyCoupon(null);
    toast({
      title: "Coupon Removed",
      description: "Coupon discount has been removed from your cart.",
      variant: "success",
    });
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {/* Cart Header */}
        <div className="border-b border-border/60 pb-5 mb-8">
          <h1 className="font-serif text-3xl font-bold text-foreground">Shopping Bag</h1>
          <p className="text-sm text-muted-foreground mt-1 font-light">
            Review your selections and apply promo codes before finalizing your order.
          </p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* 1. Items List (Left 2 cols) */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-card border border-border/40 rounded-lg shadow-sm"
                >
                  {/* Product Thumbnail */}
                  <div className="relative aspect-4/5 w-24 shrink-0 bg-secondary rounded overflow-hidden">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>

                  {/* Product Specs */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <div>
                          <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold">
                            {item.brand}
                          </p>
                          <h3 className="text-sm font-semibold tracking-tight text-foreground line-clamp-1">
                            <Link href={`/products/${item.variantId}`} className="hover:underline">
                              {item.name}
                            </Link>
                          </h3>
                          <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                            <span>Size: <strong className="text-foreground">{item.size}</strong></span>
                            <span>Color: <strong className="text-foreground">{item.color}</strong></span>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-foreground shrink-0">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>

                    {/* Adjust quantity and remove */}
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center border border-border rounded bg-secondary/10">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="p-1.5 hover:bg-secondary disabled:opacity-30 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold select-none">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="p-1.5 hover:bg-secondary disabled:opacity-30 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          removeItem(item.id);
                          toast({
                            title: "Item Removed",
                            description: `${item.name} removed from your bag.`,
                            variant: "success",
                          });
                        }}
                        className="text-xs text-rose-600 hover:text-rose-700 flex items-center gap-1 font-semibold transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 2. Order Summary (Right 1 col) */}
            <div className="space-y-6">
              {/* Promo Code Block */}
              <div className="bg-card border border-border/40 rounded-lg p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-bold tracking-wider uppercase flex items-center gap-1.5">
                  <Tag className="h-4.5 w-4.5 text-accent" />
                  Promo Code
                </h3>
                {coupon ? (
                  <div className="bg-emerald-50 text-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 rounded p-3 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-1.5">
                      <Percent className="h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        Code <strong className="font-bold">{coupon.code}</strong> applied ({coupon.discountType === "PERCENT" ? `${coupon.value}%` : `$${coupon.value}`} off)
                      </span>
                    </div>
                    <button
                      onClick={handleRemoveCoupon}
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. WELCOME10"
                      required
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="flex-1 px-3 py-1.5 border border-border text-sm rounded bg-background focus:outline-none focus:ring-1 focus:ring-accent"
                    />
                    <button
                      type="submit"
                      disabled={validating || !couponCode.trim()}
                      className="px-4 py-1.5 bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-semibold uppercase tracking-wider rounded transition-colors disabled:opacity-50"
                    >
                      {validating ? "Checking..." : "Apply"}
                    </button>
                  </form>
                )}
              </div>

              {/* Pricing breakdown */}
              <div className="bg-card border border-border/40 rounded-lg p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-bold tracking-wider uppercase border-b border-border pb-3">
                  Order Summary
                </h3>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-emerald-600">Free</span>
                      ) : (
                        formatPrice(shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Estimated Tax (8.25%)</span>
                    <span className="font-semibold">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3.5 text-base font-bold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href="/checkout"
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-widest rounded-md hover:bg-primary/95 transition-colors shadow-md"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-secondary/15 border border-border/40 rounded-lg max-w-xl mx-auto space-y-4">
            <ShoppingBag className="h-10 w-10 text-muted-foreground mx-auto" />
            <h3 className="font-semibold text-base">Your shopping bag is empty</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              Looks like you haven't added any products to your cart yet. Explore our latest drops to find something you'll love.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
