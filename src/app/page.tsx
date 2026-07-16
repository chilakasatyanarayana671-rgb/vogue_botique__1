import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import ProductCard from "@/components/product/product-card";
import {
  getFeaturedProducts,
  getNewArrivals,
  getTrendingProducts,
} from "@/lib/products";
import { ArrowRight, Star, ShieldCheck, Truck, RefreshCw } from "lucide-react";

export const revalidate = 3600; // Cache page for an hour

export default async function HomePage() {
  const [featuredProducts, newArrivals, trendingProducts] = await Promise.all([
    getFeaturedProducts(),
    getNewArrivals(),
    getTrendingProducts(),
  ]);

  const categories = [
    {
      name: "Men's Collection",
      href: "/collections/men",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
      count: "12 Products"
    },
    {
      name: "Women's Collection",
      href: "/collections/women",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
      count: "18 Products"
    },
    {
      name: "Luxury Accessories",
      href: "/collections/accessories",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
      count: "9 Products"
    }
  ];

  const instagramFeed = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1554412933-514a83d2f3c8?q=80&w=300&auto=format&fit=crop"
  ];

  return (
    <MainLayout>
      {/* 1. Hero Fashion Banner */}
      <section className="relative h-[85vh] w-full bg-neutral-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop"
            alt="Vogue Editorial Cover"
            className="w-full h-full object-cover opacity-60 object-center scale-105 animate-pulse"
            style={{ animationDuration: "12s" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white flex flex-col items-center gap-6">
          <p className="text-xs uppercase tracking-widest font-semibold opacity-95">
            Summer Editorial 2026
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
            The Art of Elegance
          </h1>
          <p className="text-base sm:text-lg max-w-xl opacity-80 font-light leading-relaxed">
            Discover curated, premium fashion pieces designed to elevate your personal aesthetic and stand the test of time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full justify-center">
            <Link
              href="/collections/men"
              className="px-8 py-3 bg-white text-neutral-950 font-semibold tracking-wider text-xs uppercase hover:bg-neutral-100 transition-colors rounded shadow-lg"
            >
              Shop Men
            </Link>
            <Link
              href="/collections/women"
              className="px-8 py-3 bg-transparent border border-white text-white font-semibold tracking-wider text-xs uppercase hover:bg-white hover:text-neutral-950 transition-all rounded"
            >
              Shop Women
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Value Propositions */}
      <section className="py-10 bg-secondary border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Truck className="h-6 w-6 text-accent" />
              <h4 className="text-sm font-semibold tracking-tight">Free Worldwide Delivery</h4>
              <p className="text-xs text-muted-foreground">On all orders above $150</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <RefreshCw className="h-6 w-6 text-accent" />
              <h4 className="text-sm font-semibold tracking-tight">Easy 30-Day Returns</h4>
              <p className="text-xs text-muted-foreground">Hassle-free return policy</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-accent" />
              <h4 className="text-sm font-semibold tracking-tight">Secure Checkout</h4>
              <p className="text-xs text-muted-foreground">SSL Encrypted Payments via Stripe</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Star className="h-6 w-6 text-accent" />
              <h4 className="text-sm font-semibold tracking-tight">Premium Materials</h4>
              <p className="text-xs text-muted-foreground">Organic cotton, leather & silk</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-serif text-3xl font-bold tracking-tight">Curated Collections</h2>
            <p className="text-sm text-muted-foreground mt-2 font-light">
              Explore our handpicked selections designed to suit every lifestyle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative h-96 rounded-lg overflow-hidden block shadow-sm"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover object-center transition-transform duration-750 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white space-y-1">
                  <span className="text-[10px] uppercase tracking-wider font-semibold opacity-75">
                    {cat.count}
                  </span>
                  <h3 className="font-serif text-xl font-bold">{cat.name}</h3>
                  <div className="flex items-center gap-1 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section className="py-16 bg-secondary/30 border-t border-b border-border/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight">New Arrivals</h2>
              <p className="text-sm text-muted-foreground mt-1 font-light">
                Fresh drops featuring modern silhouettes and cuts.
              </p>
            </div>
            <Link
              href="/collections/new-arrivals"
              className="flex items-center gap-1.5 text-sm font-semibold hover:underline text-primary"
            >
              See All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Promotional Fashion Banner */}
      <section className="relative py-28 bg-neutral-950 text-white overflow-hidden my-10">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop"
            alt="Promo Banner"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center flex flex-col items-center gap-6">
          <span className="text-[10px] tracking-widest uppercase bg-accent text-accent-foreground px-3 py-1 font-semibold rounded">
            LIMITED TIME OFFER
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold">10% Off Your First Purchase</h2>
          <p className="text-sm sm:text-base max-w-lg opacity-85 leading-relaxed font-light">
            Use code <span className="font-bold text-accent">WELCOME10</span> at checkout. Subscribe to our newsletter to receive access to private sales and collections drops.
          </p>
          <Link
            href="/shop"
            className="px-8 py-3 bg-white text-neutral-950 font-semibold tracking-wider text-xs uppercase hover:bg-neutral-100 transition-colors rounded shadow-md mt-2"
          >
            Shop Current Drop
          </Link>
        </div>
      </section>

      {/* 6. Trending Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl font-bold tracking-tight">Trending Now</h2>
              <p className="text-sm text-muted-foreground mt-1 font-light">
                High-demand customer favorites this season.
              </p>
            </div>
            <Link
              href="/collections/trending"
              className="flex items-center gap-1.5 text-sm font-semibold hover:underline text-primary"
            >
              See All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Instagram Editorial Gallery */}
      <section className="py-20 bg-secondary/20 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">Share your style</span>
            <h2 className="font-serif text-3xl font-bold mt-1">Inspired by #VOGUE</h2>
            <p className="text-sm text-muted-foreground mt-1 font-light">
              Mention us on Instagram for a chance to be featured in our seasonal lookbook.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {instagramFeed.map((url, i) => (
              <div
                key={i}
                className="group relative aspect-square bg-neutral-200 overflow-hidden rounded-md shadow-sm"
              >
                <img
                  src={url}
                  alt={`Instagram Post ${i + 1}`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs font-semibold uppercase tracking-wider">
                    View Look
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
