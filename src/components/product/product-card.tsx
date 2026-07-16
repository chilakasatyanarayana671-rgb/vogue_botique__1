"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/hooks/use-wishlist";
import { formatPrice } from "@/lib/utils";
import { Heart, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    brand: string;
    basePrice: number;
    salePrice: number | null;
    images: { url: string; alt?: string }[];
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { id, name, slug, brand, basePrice, salePrice, images } = product;
  const { toast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const isWishlisted = isInWishlist(id);

  const mainImage = images[currentImageIndex]?.url || "/placeholder-product.jpg";
  const hoverImage = images[1]?.url || mainImage;

  const discountPercent = salePrice
    ? Math.round(((basePrice - salePrice) / basePrice) * 100)
    : 0;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(id);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Added to Wishlist",
      description: isWishlisted
        ? `${name} has been removed.`
        : `${name} is saved to your wishlist.`,
      variant: "success",
    });
  };

  return (
    <div className="group relative flex flex-col bg-card border border-border/40 rounded-lg overflow-hidden transition-all duration-300 hover:shadow-md">
      {/* Product Image Container */}
      <Link
        href={`/products/${slug}`}
        className="relative aspect-4/5 w-full bg-secondary overflow-hidden block"
        onMouseEnter={() => images.length > 1 && setCurrentImageIndex(1)}
        onMouseLeave={() => setCurrentImageIndex(0)}
      >
        <img
          src={mainImage}
          alt={name}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Promo Badges */}
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded tracking-wide">
            {discountPercent}% OFF
          </span>
        )}

        {/* Add to Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 p-2 rounded-full glass hover:bg-card text-foreground transition-all duration-200 shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
          aria-label="Add to wishlist"
        >
          <Heart
            className={cn(
              "h-4.5 w-4.5 transition-colors duration-300",
              isWishlisted ? "fill-rose-500 text-rose-500" : "text-foreground"
            )}
          />
        </button>
      </Link>

      {/* Info Area */}
      <div className="flex-grow p-4 flex flex-col gap-1">
        <p className="text-xs text-muted-foreground tracking-widest uppercase font-semibold">
          {brand}
        </p>
        
        <h3 className="text-sm font-medium tracking-tight text-foreground line-clamp-1">
          <Link href={`/products/${slug}`} className="hover:underline">
            {name}
          </Link>
        </h3>

        {/* Price Display */}
        <div className="mt-1 flex items-baseline gap-2">
          {salePrice ? (
            <>
              <span className="text-sm font-semibold text-rose-600">
                {formatPrice(salePrice)}
              </span>
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(basePrice)}
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-foreground">
              {formatPrice(basePrice)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
