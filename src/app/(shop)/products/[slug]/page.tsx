import { getProductBySlug, queryProducts } from "@/lib/products";
import { notFound } from "next/navigation";
import MainLayout from "@/components/layout/main-layout";
import ProductDetailsClient from "@/components/product/product-details-client";
import ProductCard from "@/components/product/product-card";
import type { Metadata } from "next";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} | ${product.brand}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | ${product.brand}`,
      description: product.shortDescription,
      images: [{ url: product.images[0]?.url || "" }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Query related products (same gender or brand)
  const allProducts = await queryProducts({ gender: product.gender.toLowerCase() });
  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {/* Interactive Client Component for gallery/variants */}
        <ProductDetailsClient product={product} />

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section className="mt-24 pt-12 border-t border-border/60">
            <h2 className="font-serif text-2xl font-bold tracking-tight mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
}
