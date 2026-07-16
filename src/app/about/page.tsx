import MainLayout from "@/components/layout/main-layout";
import Link from "next/link";
import { Sparkles, Shield, Compass } from "lucide-react";

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow space-y-16">
        {/* Banner */}
        <section className="relative h-96 w-full bg-neutral-900 flex items-center justify-center overflow-hidden rounded-lg">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1200&auto=format&fit=crop"
              alt="About Vogue"
              className="w-full h-full object-cover opacity-50 object-center"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>
          <div className="relative z-10 max-w-xl mx-auto text-center text-white space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-accent font-bold">Our Story</span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Luxury Defined</h1>
            <p className="text-xs sm:text-sm font-light opacity-90 leading-relaxed">
              Curating high-end clothing and styling essentials that represent the pinnacle of modern tailoring.
            </p>
          </div>
        </section>

        {/* Brand values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3 text-center p-6 bg-secondary/15 rounded-lg border border-border/30">
            <Sparkles className="h-8 w-8 text-accent mx-auto" />
            <h3 className="font-serif text-lg font-bold">Uncompromising Quality</h3>
            <p className="text-xs text-muted-foreground leading-relaxed font-light">
              We source our silk, cashmere, virgin wool, and full-grain leathers from verified, environmentally conscious heritage mills.
            </p>
          </div>

          <div className="space-y-3 text-center p-6 bg-secondary/15 rounded-lg border border-border/30">
            <Compass className="h-8 w-8 text-accent mx-auto" />
            <h3 className="font-serif text-lg font-bold">Timeless Aesthetics</h3>
            <p className="text-xs text-muted-foreground leading-relaxed font-light">
              Our designs transcend fleeting micro-trends. We design structured outerwear and silhouettes built to form the cornerstone of your wardrobe.
            </p>
          </div>

          <div className="space-y-3 text-center p-6 bg-secondary/15 rounded-lg border border-border/30">
            <Shield className="h-8 w-8 text-accent mx-auto" />
            <h3 className="font-serif text-lg font-bold">Ethical Sourcing</h3>
            <p className="text-xs text-muted-foreground leading-relaxed font-light">
              Every step of our supply chain is mapped, ensuring fair wages, safe factories, and minimized environmental footprint.
            </p>
          </div>
        </section>

        {/* Narrative */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-wider">The Atelier</span>
            <h2 className="font-serif text-3xl font-bold text-foreground">Tailored for the Modern Muse</h2>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Founded in 2026, Vogue Boutique emerged with a singular vision: to dismantle the boundaries between luxury couture and everyday wear. We believe garments should feel like a second skin, conveying elegance and personal identity without effort.
            </p>
            <p className="text-sm text-muted-foreground font-light leading-relaxed">
              Based in Soho, New York, our in-house atelier drafts designs that focus on precise draping, comfort, and premium textile weights. Whether a silk slip dress or a raw Japanese selvedge denim, our garments are crafted with care.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block px-6 py-2.5 bg-primary text-primary-foreground text-xs uppercase font-semibold tracking-wider rounded hover:bg-primary/95 transition-colors"
              >
                Explore Current Drop
              </Link>
            </div>
          </div>
          <div className="aspect-4/5 w-full bg-secondary overflow-hidden rounded-lg shadow-md max-h-[450px]">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop"
              alt="Tailoring"
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
