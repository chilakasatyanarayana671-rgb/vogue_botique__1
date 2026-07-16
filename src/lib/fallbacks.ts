export interface FallbackProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  shortDescription: string;
  brand: string;
  gender: string;
  basePrice: number;
  salePrice: number | null;
  currency: string;
  status: string;
  isFeatured: boolean;
  isNewArrival: boolean;
  isTrending: boolean;
  material: string;
  careInstructions: string;
  images: { url: string; alt?: string }[];
  variants: {
    id: string;
    size: { name: string; value: string };
    color: { name: string; hexValue: string };
    sku: string;
    stock: number;
  }[];
}

export const FALLBACK_PRODUCTS: FallbackProduct[] = [
  {
    id: "fb-1",
    name: "Men's Classic Leather Jacket",
    slug: "mens-classic-leather-jacket",
    sku: "M-LTHR-JKT-01",
    description: "Crafted from full-grain lambskin leather, this timeless jacket features premium metal hardware, structured shoulders, and a clean silhouette.",
    shortDescription: "Timeless full-grain lambskin leather jacket.",
    brand: "Vogue Homme",
    gender: "MEN",
    basePrice: 299.99,
    salePrice: 249.99,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: true,
    isNewArrival: false,
    isTrending: true,
    material: "100% Lambskin Leather, Polyester Lining",
    careInstructions: "Professional leather clean only.",
    images: [
      { url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop", alt: "Leather Jacket Front" },
      { url: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=600&auto=format&fit=crop", alt: "Leather Jacket Back" }
    ],
    variants: [
      { id: "fbv-1", size: { name: "Medium", value: "M" }, color: { name: "Midnight Black", hexValue: "#0B0C10" }, sku: "M-LTHR-JKT-01-M-BLK", stock: 15 },
      { id: "fbv-2", size: { name: "Large", value: "L" }, color: { name: "Midnight Black", hexValue: "#0B0C10" }, sku: "M-LTHR-JKT-01-L-BLK", stock: 10 }
    ]
  },
  {
    id: "fb-2",
    name: "Women's Silk Slip Dress",
    slug: "womens-silk-slip-dress",
    sku: "W-SLK-DRS-08",
    description: "Cut on the bias to drape gracefully, this slip dress is crafted from heavy-weight mulberry silk satin. Features adjustable spaghetti straps.",
    shortDescription: "Elegant bias-cut mulberry silk satin slip dress.",
    brand: "Vogue Atelier",
    gender: "WOMEN",
    basePrice: 189.99,
    salePrice: 149.99,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: true,
    isNewArrival: true,
    isTrending: true,
    material: "100% Mulberry Silk",
    careInstructions: "Hand wash cold or dry clean.",
    images: [
      { url: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop", alt: "Silk Dress Front" },
      { url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop", alt: "Silk Dress Detail" }
    ],
    variants: [
      { id: "fbv-3", size: { name: "Small", value: "S" }, color: { name: "Burgundy Crimson", hexValue: "#800020" }, sku: "W-SLK-DRS-08-S-BUR", stock: 8 },
      { id: "fbv-4", size: { name: "Medium", value: "M" }, color: { name: "Burgundy Crimson", hexValue: "#800020" }, sku: "W-SLK-DRS-08-M-BUR", stock: 12 }
    ]
  },
  {
    id: "fb-3",
    name: "Men's Wool Trench Coat",
    slug: "mens-wool-trench-coat",
    sku: "M-WOL-TRN-04",
    description: "A double-breasted overcoat woven from high-grade virgin wool. Features adjustable cuffs, a matching belt, and deep inner pockets.",
    shortDescription: "Double-breasted trench coat in premium virgin wool.",
    brand: "Vogue Homme",
    gender: "MEN",
    basePrice: 349.99,
    salePrice: null,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: true,
    isNewArrival: true,
    isTrending: true,
    material: "80% Virgin Wool, 20% Nylon",
    careInstructions: "Dry clean only.",
    images: [{ url: "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop", alt: "Wool Trench Coat" }],
    variants: [
      { id: "fbv-5", size: { name: "Medium", value: "M" }, color: { name: "Camel Tan", hexValue: "#C19A6B" }, sku: "M-WOL-TRN-04-M-CAM", stock: 5 }
    ]
  },
  {
    id: "fb-4",
    name: "Women's Classic Trench Coat",
    slug: "womens-classic-trench-coat",
    sku: "W-CLS-TRN-09",
    description: "Our signature double-breasted trench coat. Crafted from water-resistant cotton gabardine, featuring epaulettes and double horn-button accents.",
    shortDescription: "Water-resistant cotton gabardine trench coat.",
    brand: "Vogue Atelier",
    gender: "WOMEN",
    basePrice: 249.99,
    salePrice: null,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: true,
    isNewArrival: false,
    isTrending: true,
    material: "100% Cotton Gabardine",
    careInstructions: "Dry clean only.",
    images: [{ url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop", alt: "Womens Trench Coat" }],
    variants: [
      { id: "fbv-6", size: { name: "Medium", value: "M" }, color: { name: "Camel Tan", hexValue: "#C19A6B" }, sku: "W-CLS-TRN-09-M-CAM", stock: 7 }
    ]
  },
  {
    id: "fb-5",
    name: "Classic Leather Tote Bag",
    slug: "classic-leather-tote-bag",
    sku: "A-LTH-TOT-16",
    description: "An elegant, structured tote bag crafted from scratch-resistant Saffiano leather. Designed with a spacious central compartment.",
    shortDescription: "Scratch-resistant Saffiano leather structured tote.",
    brand: "Maison Luxe",
    gender: "UNISEX",
    basePrice: 219.99,
    salePrice: 189.99,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: true,
    isNewArrival: false,
    isTrending: true,
    material: "Saffiano Calf Leather",
    careInstructions: "Wipe with a dry soft cloth.",
    images: [{ url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop", alt: "Leather Tote Bag" }],
    variants: [
      { id: "fbv-7", size: { name: "One Size", value: "O/S" }, color: { name: "Midnight Black", hexValue: "#0B0C10" }, sku: "A-LTH-TOT-16-OS-BLK", stock: 20 }
    ]
  },
  {
    id: "fb-6",
    name: "Sleek Acetate Sunglasses",
    slug: "sleek-acetate-sunglasses",
    sku: "A-SLK-SUN-18",
    description: "Handmade square frames crafted from high-quality cellulose acetate. Fitted with category 3 polarized lenses providing complete UVA/UVB protection.",
    shortDescription: "Handmade acetate frames with polarized lenses.",
    brand: "Maison Luxe",
    gender: "UNISEX",
    basePrice: 89.99,
    salePrice: 69.99,
    currency: "USD",
    status: "ACTIVE",
    isFeatured: false,
    isNewArrival: true,
    isTrending: true,
    material: "Cellulose Acetate",
    careInstructions: "Clean lenses with microfibre cloth.",
    images: [{ url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop", alt: "Sunglasses" }],
    variants: [
      { id: "fbv-8", size: { name: "One Size", value: "O/S" }, color: { name: "Midnight Black", hexValue: "#0B0C10" }, sku: "A-SLK-SUN-18-OS-BLK", stock: 30 }
    ]
  }
];

export const FALLBACK_CATEGORIES = [
  { name: "Men", slug: "men", image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop" },
  { name: "Women", slug: "women", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop" },
  { name: "Accessories", slug: "accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop" }
];
