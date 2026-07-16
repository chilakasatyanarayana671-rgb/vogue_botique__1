"use client";

import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import {
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Truck,
  RotateCcw,
  Sparkles,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductDetailsClientProps {
  product: {
    id: string;
    name: string;
    slug: string;
    sku: string;
    description: string;
    shortDescription: string;
    brand: string;
    gender: string;
    basePrice: number;
    salePrice: number | null;
    material: string;
    careInstructions: string;
    images: { url: string; alt?: string }[];
    variants: {
      id: string;
      sku: string;
      stock: number;
      price?: number;
      size: { name: string; value: string };
      color: { name: string; hexValue: string };
    }[];
  };
}

export default function ProductDetailsClient({
  product,
}: ProductDetailsClientProps) {
  const router = useRouter();
  const { toast } = useToast();
  const addItemToCart = useCart((state) => state.addItem);
  const { toggleWishlist, isInWishlist } = useWishlist();

  const { id, name, brand, basePrice, salePrice, description, material, careInstructions, images, variants } = product;

  // Extract unique sizes & colors from variants
  const uniqueColors = Array.from(
    new Map(variants.map((v) => [v.color.name, v.color])).values()
  );
  const uniqueSizes = Array.from(
    new Map(variants.map((v) => [v.size.value, v.size])).values()
  );

  // States
  const [selectedColor, setSelectedColor] = useState(uniqueColors[0]);
  const [selectedSize, setSelectedSize] = useState(uniqueSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"desc" | "material" | "shipping">("desc");

  // Determine matching variant
  const matchingVariant = variants.find(
    (v) =>
      v.color.name === selectedColor?.name &&
      v.size.value === selectedSize?.value
  );

  const isWishlisted = isInWishlist(id);
  const currentPrice = matchingVariant?.price || salePrice || basePrice;
  const isOutOfStock = !matchingVariant || matchingVariant.stock === 0;
  const maxStockAvailable = matchingVariant?.stock || 0;

  const handleQuantityChange = (type: "inc" | "dec") => {
    if (type === "dec") {
      setQuantity((prev) => Math.max(1, prev - 1));
    } else {
      setQuantity((prev) => Math.min(maxStockAvailable, prev + 1));
    }
  };

  const handleAddToCart = () => {
    if (!matchingVariant) return;

    addItemToCart(
      {
        id: matchingVariant.id, // ID is the variant ID
        productId: id,
        variantId: matchingVariant.id,
        name,
        brand,
        price: currentPrice,
        image: images[0]?.url || "/placeholder-product.jpg",
        size: selectedSize.value,
        color: selectedColor.name,
        stock: maxStockAvailable,
      },
      quantity
    );

    toast({
      title: "Added to Cart",
      description: `${quantity}x ${name} (${selectedSize.value}, ${selectedColor.name}) successfully added.`,
      variant: "success",
    });
  };

  const handleBuyNow = () => {
    if (!matchingVariant) return;
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
      {/* 1. Gallery Section */}
      <div className="space-y-4">
        {/* Large Display Image */}
        <div className="relative aspect-4/5 w-full bg-secondary overflow-hidden rounded-lg border border-border/40">
          <img
            src={images[activeImageIndex]?.url || "/placeholder-product.jpg"}
            alt={name}
            className="w-full h-full object-cover object-center transition-opacity duration-300"
          />
        </div>

        {/* Image Thumbnails Slider */}
        {images.length > 1 && (
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={cn(
                  "relative aspect-4/5 w-20 shrink-0 bg-secondary rounded overflow-hidden border cursor-pointer transition-colors duration-250",
                  activeImageIndex === index
                    ? "border-accent ring-1 ring-accent"
                    : "border-border/60 opacity-70 hover:opacity-100"
                )}
              >
                <img
                  src={img.url}
                  alt={`${name} thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 2. Product Details Section */}
      <div className="flex flex-col gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-accent font-semibold">
            {brand}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground mt-1">
            {name}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">SKU: {matchingVariant?.sku || product.sku}</p>
        </div>

        {/* Pricing Display */}
        <div className="flex items-baseline gap-3 border-b border-border/40 pb-5">
          {salePrice ? (
            <>
              <span className="text-2xl font-bold text-rose-600">
                {formatPrice(currentPrice)}
              </span>
              <span className="text-base text-muted-foreground line-through">
                {formatPrice(basePrice)}
              </span>
            </>
          ) : (
            <span className="text-2xl font-bold text-foreground">
              {formatPrice(currentPrice)}
            </span>
          )}
        </div>

        {/* Color Swatch Selection */}
        {uniqueColors.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
              Color: <span className="text-foreground">{selectedColor?.name}</span>
            </span>
            <div className="flex gap-3">
              {uniqueColors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => {
                    setSelectedColor(color);
                    setQuantity(1); // Reset qty on variant change
                  }}
                  className={cn(
                    "h-8 w-8 rounded-full border border-neutral-300 dark:border-neutral-700 relative flex items-center justify-center cursor-pointer transition-all hover:scale-105",
                    selectedColor?.name === color.name
                      ? "ring-2 ring-accent ring-offset-2 ring-offset-background"
                      : "opacity-80"
                  )}
                  style={{ backgroundColor: color.hexValue }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {uniqueSizes.length > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Size: <span className="text-foreground">{selectedSize?.value}</span>
              </span>
              <button className="text-xs hover:underline text-accent">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {uniqueSizes.map((size) => (
                <button
                  key={size.value}
                  onClick={() => {
                    setSelectedSize(size);
                    setQuantity(1);
                  }}
                  className={cn(
                    "px-4 py-2 border rounded text-xs font-medium tracking-wide transition-all uppercase cursor-pointer",
                    selectedSize?.value === size.value
                      ? "bg-primary border-primary text-primary-foreground font-semibold"
                      : "bg-background border-border text-foreground hover:bg-secondary"
                  )}
                >
                  {size.value}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Inventory Status Indicator */}
        <div className="flex items-center gap-2 text-xs">
          <span
            className={cn(
              "h-2 w-2 rounded-full",
              isOutOfStock ? "bg-red-500" : maxStockAvailable <= 5 ? "bg-amber-500" : "bg-emerald-500"
            )}
          />
          <span className="font-medium">
            {isOutOfStock
              ? "Out of Stock"
              : maxStockAvailable <= 5
              ? `Only ${maxStockAvailable} items left - Low Stock`
              : "In Stock - Ready to Ship"}
          </span>
        </div>

        {/* Quantity Selector & Wishlist Action Group */}
        <div className="flex gap-4 border-t border-b border-border/40 py-6">
          <div className="flex items-center border border-border rounded-md bg-secondary/20">
            <button
              onClick={() => handleQuantityChange("dec")}
              disabled={isOutOfStock || quantity <= 1}
              className="p-3 hover:bg-secondary disabled:opacity-30 transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-4 text-sm font-semibold select-none">{quantity}</span>
            <button
              onClick={() => handleQuantityChange("inc")}
              disabled={isOutOfStock || quantity >= maxStockAvailable}
              className="p-3 hover:bg-secondary disabled:opacity-30 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => toggleWishlist(id)}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-border rounded-md hover:bg-secondary transition-colors"
          >
            <Heart
              className={cn(
                "h-5 w-5",
                isWishlisted ? "fill-rose-500 text-rose-500" : "text-foreground"
              )}
            />
            <span className="text-xs uppercase font-bold tracking-wider">
              {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
            </span>
          </button>
        </div>

        {/* Purchase Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-primary text-primary-foreground font-semibold text-sm uppercase tracking-wider rounded-md hover:bg-primary/95 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <ShoppingBag className="h-4.5 w-4.5" />
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className="w-full py-4 border border-primary text-primary font-semibold text-sm uppercase tracking-wider rounded-md hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Buy Now
          </button>
        </div>

        {/* Security / Quality Statements */}
        <div className="grid grid-cols-2 gap-4 text-xs opacity-90 mt-2">
          <div className="flex items-center gap-2 p-3 bg-secondary/20 rounded border border-border/30">
            <Truck className="h-4 w-4 text-accent shrink-0" />
            <span>Fast Shipping. Delivered in 3-5 days.</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-secondary/20 rounded border border-border/30">
            <RotateCcw className="h-4 w-4 text-accent shrink-0" />
            <span>Returns accepted within 30 days.</span>
          </div>
        </div>

        {/* Tabs for description / details */}
        <div className="mt-8 border-t border-border/40 pt-6">
          <div className="flex border-b border-border">
            {(["desc", "material", "shipping"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "pb-2.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors -mb-[1px] cursor-pointer",
                  activeTab === tab
                    ? "border-accent text-accent"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {tab === "desc"
                  ? "Description"
                  : tab === "material"
                  ? "Material & Care"
                  : "Shipping & Returns"}
              </button>
            ))}
          </div>

          <div className="py-4 text-sm text-foreground/80 leading-relaxed font-light">
            {activeTab === "desc" && (
              <div className="space-y-2">
                <p>{description}</p>
                <div className="flex gap-2 items-center text-xs font-semibold text-accent pt-1">
                  <Sparkles className="h-3.5 w-3.5" />
                  Premium {brand} craft garment.
                </div>
              </div>
            )}

            {activeTab === "material" && (
              <div className="space-y-3">
                {material && (
                  <p>
                    <strong className="font-semibold text-foreground">Material:</strong> {material}
                  </p>
                )}
                {careInstructions && (
                  <p>
                    <strong className="font-semibold text-foreground">Care:</strong> {careInstructions}
                  </p>
                )}
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-2 text-xs">
                <p>
                  <strong>Standard Shipping:</strong> Free for orders exceeding $150. Otherwise, flat rate of $15.
                </p>
                <p>
                  <strong>Delivery Time:</strong> Standard orders ship next-day and arrive in 3-5 business days. Express shipping options available at checkout.
                </p>
                <p>
                  <strong>Returns:</strong> Returns are accepted within 30 days of delivery. Returns must be unworn, with all original tags attached.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
