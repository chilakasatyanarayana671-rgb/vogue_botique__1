import MainLayout from "@/components/layout/main-layout";
import ProductCard from "@/components/product/product-card";
import { queryProducts } from "@/lib/products";
import { notFound } from "next/navigation";

interface CollectionPageProps {
  params: Promise<{
    collection: string;
  }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { collection } = await params;

  // Validate collection name
  const validCollections = ["men", "women", "accessories", "new-arrivals", "trending", "sale"];
  if (!validCollections.includes(collection)) {
    notFound();
  }

  // Set collection meta details
  let title = "";
  let description = "";
  let bannerImage = "";
  let queryParams: any = {};

  switch (collection) {
    case "men":
      title = "Men's Collection";
      description = "Tailored shirts, structured coats, casual trousers, and premium leather footwear.";
      bannerImage = "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop";
      queryParams.gender = "men";
      break;
    case "women":
      title = "Women's Collection";
      description = "Luxurious silk dresses, wool-blend knits, raw denim, and handcrafted leather ankle boots.";
      bannerImage = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop";
      queryParams.gender = "women";
      break;
    case "accessories":
      title = "Luxury Accessories";
      description = "Complete your look with scratch-resistant Saffiano leather bags, fine jewelry, and polarized sunglasses.";
      bannerImage = "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop";
      queryParams.category = "accessories";
      break;
    case "new-arrivals":
      title = "New Arrivals";
      description = "Be the first to wear our latest designer drops, fresh fabrics, and seasonal pieces.";
      bannerImage = "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop";
      break;
    case "trending":
      title = "Trending Now";
      description = "Our most sought-after products, viral styling pieces, and modern wardrobe must-haves.";
      bannerImage = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop";
      break;
    case "sale":
      title = "Exclusive Sale";
      description = "Enjoy premium designer items, high-grade knits, and leather goods at limited-time discount pricing.";
      bannerImage = "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop";
      break;
  }

  // Get products
  let products = await queryProducts(queryParams);

  // Custom filters for specials
  if (collection === "new-arrivals") {
    products = products.filter((p) => p.isNewArrival);
  } else if (collection === "trending") {
    products = products.filter((p) => p.isTrending);
  } else if (collection === "sale") {
    products = products.filter((p) => p.salePrice !== null);
  }

  return (
    <MainLayout>
      {/* Editorial Header Banner */}
      <section className="relative h-60 w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={bannerImage}
            alt={title}
            className="w-full h-full object-cover opacity-40 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white space-y-2">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">{title}</h1>
          <p className="text-xs sm:text-sm max-w-xl opacity-90 mx-auto font-light leading-relaxed">
            {description}
          </p>
        </div>
      </section>

      {/* Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-secondary/20 border border-border/40 rounded-lg">
            <p className="text-sm text-muted-foreground">
              No products found in this collection.
            </p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
