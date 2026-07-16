import MainLayout from "@/components/layout/main-layout";
import { HelpCircle } from "lucide-react";

export default function FAQPage() {
  const faqs = [
    {
      q: "Where do you ship from and what are the delivery times?",
      a: "All orders ship from our central NYC warehouse. Standard shipping takes 3-5 business days within the United States. International shipping times range from 7-14 business days depending on customs clearance.",
    },
    {
      q: "How can I return an item?",
      a: "We accept returns of unworn, unwashed items with all original tags attached within 30 days of delivery. To initiate a return, visit your customer account dashboard, select the order, and request a return slip, or contact concierge@vogueboutique.com.",
    },
    {
      q: "What materials do you use in your garments?",
      a: "We are committed to textile excellence. Our knitwear uses Grade-A Mongolian cashmere and fine organic wools. Our dresses utilize pure mulberry silk satin. All cotton garments are made from organic Pima long-staple cotton.",
    },
    {
      q: "How does the sizing run?",
      a: "Most of our apparel runs true to size. Outerwear is tailored with a slightly relaxed profile for layering. Wide-leg denim runs high-waisted. Detailed measurements are available on each product's 'Size Guide' popup.",
    },
    {
      q: "Is payment checkout secure?",
      a: "Yes. All credit card transactions are handled directly through Stripe, the global leader in e-commerce payments. We utilize SSL encryption and never store payment credentials on our servers.",
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 py-16 flex-grow space-y-12">
        <div className="text-center space-y-2">
          <HelpCircle className="h-10 w-10 text-accent mx-auto" />
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight">Frequently Asked Questions</h1>
          <p className="text-sm text-muted-foreground font-light max-w-sm mx-auto">
            Everything you need to know about deliveries, returns, sizing, and payment processing.
          </p>
        </div>

        <div className="border-t border-border/40 pt-8 divide-y divide-border/45">
          {faqs.map((faq, i) => (
            <div key={i} className="py-6 first:pt-0 last:pb-0 space-y-2">
              <h3 className="font-serif text-lg font-bold text-foreground">
                {faq.q}
              </h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
