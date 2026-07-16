import MainLayout from "@/components/layout/main-layout";
import ProductCard from "@/components/product/product-card";
import { queryProducts } from "@/lib/products";
import Link from "next/link";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "" } = await searchParams;

  const products = await queryProducts({ query: q });

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {/* Search Results Header */}
        <div className="border-b border-border/60 pb-5 mb-8">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">Search Results</span>
          <h1 className="font-serif text-3xl font-bold mt-1 text-foreground">
            {q ? `Results for "${q}"` : "Search Collections"}
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Found {products.length} {products.length === 1 ? "match" : "matches"}
          </p>
        </div>

        {/* Results Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/20 border border-border/30 rounded-lg space-y-4 max-w-2xl mx-auto">
            <h3 className="font-semibold text-base">No matches found</h3>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto leading-relaxed">
              We couldn't find any products matching your search term. Try checking your spelling or search for broader keywords like "trench" or "leather".
            </p>
            <Link
              href="/shop"
              className="inline-block px-6 py-2.5 bg-primary text-primary-foreground text-xs uppercase font-semibold tracking-wider rounded hover:bg-primary/95 transition-colors"
            >
              Browse Shop Catalogue
            </Link>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
