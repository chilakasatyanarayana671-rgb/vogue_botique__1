import Link from "next/link";
import MainLayout from "@/components/layout/main-layout";
import { Compass, ShoppingBag } from "lucide-react";

export default function NotFoundPage() {
  return (
    <MainLayout>
      <div className="max-w-md mx-auto px-4 py-24 sm:py-32 text-center flex-grow flex flex-col items-center justify-center gap-6">
        <Compass className="h-14 w-14 text-accent animate-spin" style={{ animationDuration: "12s" }} />
        
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Error 404</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Page Not Found
          </h1>
          <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed font-light">
            The collection segment, garment specification, or administration console path you requested could not be located.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center mt-2">
          <Link
            href="/"
            className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-primary/95 transition-colors shadow"
          >
            Go to Homepage
          </Link>
          <Link
            href="/shop"
            className="px-6 py-2.5 border border-border text-foreground font-semibold text-xs uppercase tracking-wider rounded hover:bg-secondary transition-all flex items-center justify-center gap-1.5"
          >
            <ShoppingBag className="h-4 w-4" />
            Browse Catalogue
          </Link>
        </div>
      </div>
    </MainLayout>
  );
}
