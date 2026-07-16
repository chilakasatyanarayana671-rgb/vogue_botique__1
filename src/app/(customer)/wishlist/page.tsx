"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { useWishlist } from "@/hooks/use-wishlist";
import { getProductsByIds } from "@/app/actions/products";
import { Trash2, ShoppingBag, HeartCrack } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface WishlistProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  brand: string;
  basePrice: number;
  salePrice: number | null;
  images: { url: string; alt?: string }[];
}

export default function WishlistPage() {
  const { toast } = useToast();
  const { productIds, removeFromWishlist } = useWishlist();
  const [products, setProducts] = useState<WishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWishlistItems() {
      if (productIds.length === 0) {
        setProducts([]);
        setLoading(false);
        return;
      }
      
      setLoading(true);
      const data = await getProductsByIds(productIds);
      setProducts(data);
      setLoading(false);
    }

    loadWishlistItems();
  }, [productIds]);

  const handleRemove = (id: string, name: string) => {
    removeFromWishlist(id);
    toast({
      title: "Removed from Wishlist",
      description: `${name} has been removed.`,
      variant: "success",
    });
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {/* Wishlist Header */}
        <div className="border-b border-border/60 pb-5 mb-8">
          <h1 className="font-serif text-3xl font-bold text-foreground">My Wishlist</h1>
          <p className="text-sm text-muted-foreground mt-1 font-light">
            Keep track of your favorite garments and styling accessories.
          </p>
        </div>

        {/* Page Content */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse flex flex-col gap-3">
                <div className="aspect-4/5 w-full bg-secondary rounded-lg" />
                <div className="h-4 bg-secondary w-1/3 rounded" />
                <div className="h-4 bg-secondary w-2/3 rounded" />
                <div className="h-4 bg-secondary w-1/4 rounded" />
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => {
              const currentPrice = product.salePrice || product.basePrice;
              const hasDiscount = !!product.salePrice;

              return (
                <div
                  key={product.id}
                  className="group relative flex flex-col bg-card border border-border/40 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-sm"
                >
                  {/* Image View */}
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative aspect-4/5 w-full bg-secondary overflow-hidden block"
                  >
                    <img
                      src={product.images[0]?.url || "/placeholder-product.jpg"}
                      alt={product.name}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-103"
                    />
                  </Link>

                  {/* Info Panel */}
                  <div className="flex-grow p-4 flex flex-col gap-1">
                    <p className="text-[10px] text-muted-foreground tracking-widest uppercase font-semibold">
                      {product.brand}
                    </p>
                    <h3 className="text-sm font-medium tracking-tight text-foreground line-clamp-1">
                      <Link href={`/products/${product.slug}`} className="hover:underline">
                        {product.name}
                      </Link>
                    </h3>
                    <div className="mt-1 flex items-baseline gap-2">
                      {hasDiscount ? (
                        <>
                          <span className="text-sm font-semibold text-rose-600">
                            {formatPrice(product.salePrice)}
                          </span>
                          <span className="text-xs text-muted-foreground line-through">
                            {formatPrice(product.basePrice)}
                          </span>
                        </>
                      ) : (
                        <span className="text-sm font-semibold text-foreground">
                          {formatPrice(product.basePrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="border-t border-border/40 p-3 bg-secondary/10 flex gap-2">
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      View Options
                    </Link>
                    <button
                      onClick={() => handleRemove(product.id, product.name)}
                      className="p-1.5 border border-border rounded text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 bg-secondary/15 border border-border/40 rounded-lg max-w-xl mx-auto space-y-4">
            <HeartCrack className="h-10 w-10 text-muted-foreground mx-auto" />
            <h3 className="font-semibold text-base">Your wishlist is empty</h3>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              Explore our current drop and click the heart icon on any product to save it to your wishlist.
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
            >
              Start Exploring
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
