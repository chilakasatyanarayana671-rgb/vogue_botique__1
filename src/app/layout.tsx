import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";
import ToastContainer from "@/components/common/toast-container";
import SessionProvider from "@/components/common/session-provider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Vogue Boutique",
    default: "Vogue Boutique - Premium Fashion E-Commerce",
  },
  description: "Discover curated luxury fashion, premium apparel, accessories, and shoes. Elevate your wardrobe with Vogue Boutique.",
  keywords: ["fashion", "e-commerce", "luxury clothing", "designer wear", "menswear", "womenswear"],
  authors: [{ name: "Vogue Boutique" }],
  metadataBase: new URL("http://localhost:3000"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/20 selection:text-accent">
        <SessionProvider>
          {children}
          <ToastContainer />
        </SessionProvider>
      </body>
    </html>
  );
}
