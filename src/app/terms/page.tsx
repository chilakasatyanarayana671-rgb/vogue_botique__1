import MainLayout from "@/components/layout/main-layout";
import { ClipboardList } from "lucide-react";

export default function TermsPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-16 flex-grow space-y-8">
        <div className="text-center space-y-2 mb-10">
          <ClipboardList className="h-10 w-10 text-accent mx-auto" />
          <h1 className="font-serif text-3xl font-bold tracking-tight">Terms & Conditions</h1>
          <p className="text-sm text-muted-foreground font-light">Effective Date: January 1, 2026</p>
        </div>

        <div className="border-t border-border/40 pt-8 text-sm text-muted-foreground font-light leading-relaxed space-y-6">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or purchasing garments from Vogue Boutique, you agree to comply with and be bound by these Terms and Conditions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">2. Purchases & Product Availability</h2>
            <p>
              All prices are listed in USD. We reserve the right to limit order quantities, modify product pricing, or cancel orders due to stock miscounts, pricing typos, or credit card fraud flags.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">3. Shipping & Logistics</h2>
            <p>
              We ship Standard packages to US addresses. While we strive to meet the 3-5 business days delivery window, shipping delays caused by carrier disruptions or weather are outside our direct control.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">4. Intellectual Property</h2>
            <p>
              The logos, editorial photography, typography, layouts, and copy on this website are the property of Vogue Boutique and are protected by US copyright law. Commercial reproduction is strictly prohibited.
            </p>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
