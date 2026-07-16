import MainLayout from "@/components/layout/main-layout";
import ProductCard from "@/components/product/product-card";
import { queryProducts, getCategories } from "@/lib/products";
import Link from "next/link";

interface ShopPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    gender?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const category = params.category || "all";
  const gender = params.gender || "all";
  const minPrice = params.minPrice ? parseFloat(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? parseFloat(params.maxPrice) : undefined;
  const sortBy = params.sortBy || "popular";

  // Query filtered products
  const products = await queryProducts({
    query,
    category,
    gender,
    minPrice,
    maxPrice,
    sortBy,
  });

  const categories = await getCategories();

  // Color options
  const colorFilters = [
    { name: "Midnight Black", hexValue: "#0B0C10" },
    { name: "Pristine White", hexValue: "#FFFFFF" },
    { name: "Charcoal Grey", hexValue: "#454545" },
    { name: "Classic Navy", hexValue: "#1D2731" },
    { name: "Camel Tan", hexValue: "#C19A6B" },
    { name: "Burgundy Crimson", hexValue: "#800020" },
    { name: "Olive Green", hexValue: "#3D5A45" },
  ];

  // Size options
  const sizeFilters = ["XS", "S", "M", "L", "XL", "US-8", "US-9", "US-10", "US-11", "O/S"];

  // Sorting options
  const sortOptions = [
    { name: "Popularity", value: "popular" },
    { name: "Newest", value: "newest" },
    { name: "Price: Low to High", value: "price-low" },
    { name: "Price: High to Low", value: "price-high" },
  ];

  // Helper to build filter URLs
  const getFilterUrl = (updatedParams: Record<string, string | null>) => {
    const nextParams = new URLSearchParams();
    if (query) nextParams.set("q", query);
    if (category !== "all") nextParams.set("category", category);
    if (gender !== "all") nextParams.set("gender", gender);
    if (minPrice) nextParams.set("minPrice", minPrice.toString());
    if (maxPrice) nextParams.set("maxPrice", maxPrice.toString());
    if (sortBy !== "popular") nextParams.set("sortBy", sortBy);

    Object.entries(updatedParams).forEach(([key, val]) => {
      if (val === null || val === "all") {
        nextParams.delete(key);
      } else {
        nextParams.set(key, val);
      }
    });

    return `/shop?${nextParams.toString()}`;
  };

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-grow">
        {/* Breadcrumbs / Header */}
        <div className="border-b border-border/60 pb-5 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">Shop Catalogue</h1>
          <p className="text-sm text-muted-foreground mt-1 font-light">
            Browse our full selection of luxury garments and accessories.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* 1. Sidebar Filters (Desktop) */}
          <aside className="w-full lg:w-64 shrink-0 space-y-6">
            {/* Gender Filter */}
            <div className="border-b border-border/60 pb-5">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Gender</h3>
              <div className="flex flex-wrap gap-2">
                {["all", "men", "women"].map((g) => (
                  <Link
                    key={g}
                    href={getFilterUrl({ gender: g })}
                    className={`px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider border transition-colors ${
                      gender === g
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:bg-secondary"
                    }`}
                  >
                    {g}
                  </Link>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="border-b border-border/60 pb-5">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Category</h3>
              <div className="flex flex-col space-y-2">
                <Link
                  href={getFilterUrl({ category: "all" })}
                  className={`text-sm hover:underline ${
                    category === "all" ? "font-bold text-accent" : "text-foreground/80"
                  }`}
                >
                  All Categories
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={getFilterUrl({ category: cat.slug })}
                    className={`text-sm hover:underline ${
                      category === cat.slug ? "font-bold text-accent" : "text-foreground/80"
                    }`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="border-b border-border/60 pb-5">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Price Range</h3>
              <div className="flex items-center gap-2">
                <Link
                  href={getFilterUrl({ minPrice: null, maxPrice: "100" })}
                  className={`text-xs px-2.5 py-1 rounded border ${
                    maxPrice === 100 ? "bg-secondary font-semibold" : "border-border hover:bg-secondary/40"
                  }`}
                >
                  Under $100
                </Link>
                <Link
                  href={getFilterUrl({ minPrice: "100", maxPrice: "250" })}
                  className={`text-xs px-2.5 py-1 rounded border ${
                    minPrice === 100 && maxPrice === 250 ? "bg-secondary font-semibold" : "border-border hover:bg-secondary/40"
                  }`}
                >
                  $100 - $250
                </Link>
                <Link
                  href={getFilterUrl({ minPrice: "250", maxPrice: null })}
                  className={`text-xs px-2.5 py-1 rounded border ${
                    minPrice === 250 ? "bg-secondary font-semibold" : "border-border hover:bg-secondary/40"
                  }`}
                >
                  Over $250
                </Link>
              </div>
              {(minPrice || maxPrice) && (
                <Link
                  href={getFilterUrl({ minPrice: null, maxPrice: null })}
                  className="text-xs text-rose-600 hover:underline block mt-3"
                >
                  Reset Price Filter
                </Link>
              )}
            </div>

            {/* Color Swatch Filter (Mock Selector) */}
            <div className="border-b border-border/60 pb-5">
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Colors</h3>
              <div className="flex flex-wrap gap-2.5">
                {colorFilters.map((color) => (
                  <button
                    key={color.name}
                    title={color.name}
                    className="h-6 w-6 rounded-full border border-neutral-300 dark:border-neutral-700 relative flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                    style={{ backgroundColor: color.hexValue }}
                  />
                ))}
              </div>
            </div>

            {/* Size Swatch Filter (Mock Selector) */}
            <div>
              <h3 className="text-sm font-semibold tracking-wider uppercase mb-3">Sizes</h3>
              <div className="flex flex-wrap gap-2">
                {sizeFilters.map((size) => (
                  <button
                    key={size}
                    className="px-2.5 py-1 border border-border text-xs rounded hover:bg-secondary transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* 2. Products Section */}
          <div className="flex-1 space-y-6">
            {/* Sorting & Result Counts */}
            <div className="flex items-center justify-between bg-secondary/20 p-4 border border-border/40 rounded-lg">
              <p className="text-xs text-muted-foreground font-medium">
                Showing {products.length} {products.length === 1 ? "product" : "products"}
              </p>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground whitespace-nowrap">Sort by</span>
                <div className="flex gap-1">
                  {sortOptions.map((opt) => (
                    <Link
                      key={opt.value}
                      href={getFilterUrl({ sortBy: opt.value })}
                      className={`px-2.5 py-1 text-xs border rounded transition-colors ${
                        sortBy === opt.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border text-foreground hover:bg-secondary"
                      }`}
                    >
                      {opt.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-secondary/10 border border-border/30 rounded-lg space-y-4">
                <p className="text-sm text-muted-foreground">
                  No products matched your filter selections.
                </p>
                <Link
                  href="/shop"
                  className="inline-block px-5 py-2 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors"
                >
                  Clear Filters
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
