"use client";

import { useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { Mail, Compass } from "lucide-react";

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);

    // Mock API call for newsletter subscription
    setTimeout(() => {
      setLoading(false);
      setEmail("");
      toast({
        title: "Subscribed Successfully",
        description: "Thank you for subscribing to our newsletter! Enjoy 10% off your next purchase.",
        variant: "success",
      });
    }, 800);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground border-t border-border mt-auto pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info & Socials */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold tracking-widest">VOGUE</h3>
            <p className="text-sm opacity-80 max-w-xs leading-relaxed">
              Curating high-end fashion, luxury outerwear, silk dresses, and minimal accessories for the modern aesthetic.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" aria-label="Instagram">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" aria-label="Facebook">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" aria-label="Twitter">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
              <a href="#" className="opacity-70 hover:opacity-100 transition-opacity" aria-label="Explore">
                <Compass className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/collections/men" className="opacity-80 hover:opacity-100 transition-opacity">
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link href="/collections/women" className="opacity-80 hover:opacity-100 transition-opacity">
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="opacity-80 hover:opacity-100 transition-opacity">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link href="/collections/trending" className="opacity-80 hover:opacity-100 transition-opacity">
                  Trending Products
                </Link>
              </li>
              <li>
                <Link href="/collections/sale" className="opacity-80 hover:opacity-100 transition-opacity text-rose-400 hover:text-rose-300">
                  Sale Collection
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4">Help & Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition-opacity">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition-opacity">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="opacity-80 hover:opacity-100 transition-opacity">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="opacity-80 hover:opacity-100 transition-opacity">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="opacity-80 hover:opacity-100 transition-opacity">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase">Newsletter</h4>
            <p className="text-sm opacity-80 leading-relaxed">
              Subscribe to receive updates on new collections, exclusive sales, and styling tips.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-2">
              <input
                type="email"
                placeholder="Your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 text-sm rounded bg-primary-foreground text-primary border border-transparent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-accent hover:bg-accent/90 text-accent-foreground text-sm font-semibold rounded transition-colors disabled:opacity-50 shrink-0"
              >
                {loading ? "Joining..." : "Join"}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs opacity-70 gap-4">
          <p>&copy; {currentYear} Vogue Boutique. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
