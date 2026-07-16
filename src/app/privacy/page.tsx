import MainLayout from "@/components/layout/main-layout";
import { Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-16 flex-grow space-y-8">
        <div className="text-center space-y-2 mb-10">
          <Lock className="h-10 w-10 text-accent mx-auto" />
          <h1 className="font-serif text-3xl font-bold tracking-tight">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground font-light">Effective Date: January 1, 2026</p>
        </div>

        <div className="border-t border-border/40 pt-8 text-sm text-muted-foreground font-light leading-relaxed space-y-6">
          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">1. Information We Collect</h2>
            <p>
              We collect information you provide directly, such as when creating an account, making a purchase, subscribing to our newsletter, or contacting support. This includes your name, email, billing address, shipping address, phone number, and transaction logs.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">2. How We Use Your Information</h2>
            <p>
              We use your information to process transactions, manage account access, deliver packages, send tracking info, answer queries, and distribute newsletters (if subscribed). We do not sell or trade your data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">3. Payment Security</h2>
            <p>
              Credit card payments are handled securely by Stripe. We never store your full card details, PINs, or CVV digits. Stripe is certified as a PCI Level 1 Service Provider, meeting the highest industry security benchmarks.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-foreground">4. Cookies & Analytics</h2>
            <p>
              We utilize session cookies to persist items inside your shopping cart, remember login authentication tokens, and understand site traffic trends. You can disable cookies in your browser settings, though this may restrict cart functionality.
            </p>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
