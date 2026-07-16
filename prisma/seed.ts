import { PrismaClient, Role, DiscountType } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Starting database seeding...");

  // 1. Clean existing data
  console.log("Cleaning database...");
  await prisma.review.deleteMany();
  await prisma.couponUsage.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.productTag.deleteMany();
  await prisma.product.deleteMany();
  await prisma.subcategory.deleteMany();
  await prisma.category.deleteMany();
  await prisma.size.deleteMany();
  await prisma.color.deleteMany();
  await prisma.address.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();

  // 2. Seed Users
  console.log("Seeding users...");
  const adminPasswordHash = await bcrypt.hash("AdminPassword123!", 10);
  const customerPasswordHash = await bcrypt.hash("CustomerPassword123!", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@vogueboutique.com",
      password: adminPasswordHash,
      role: Role.ADMIN,
    },
  });

  const customer = await prisma.user.create({
    data: {
      name: "John Doe",
      email: "customer@vogueboutique.com",
      password: customerPasswordHash,
      role: Role.CUSTOMER,
    },
  });

  // Seed customer default addresses
  const address = await prisma.address.create({
    data: {
      userId: customer.id,
      type: "SHIPPING",
      firstName: "John",
      lastName: "Doe",
      company: "Acme Inc.",
      addressLine1: "123 Fashion Blvd",
      addressLine2: "Suite 400",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "United States",
      phone: "+15550199",
      isDefault: true,
    },
  });

  await prisma.address.create({
    data: {
      userId: customer.id,
      type: "BILLING",
      firstName: "John",
      lastName: "Doe",
      company: "Acme Inc.",
      addressLine1: "123 Fashion Blvd",
      addressLine2: "Suite 400",
      city: "New York",
      state: "NY",
      postalCode: "10001",
      country: "United States",
      phone: "+15550199",
      isDefault: true,
    },
  });

  // 3. Seed Colors & Sizes
  console.log("Seeding sizes and colors...");
  const colorsData = [
    { name: "Midnight Black", hexValue: "#0B0C10" },
    { name: "Pristine White", hexValue: "#FFFFFF" },
    { name: "Charcoal Grey", hexValue: "#454545" },
    { name: "Classic Navy", hexValue: "#1D2731" },
    { name: "Camel Tan", hexValue: "#C19A6B" },
    { name: "Burgundy Crimson", hexValue: "#800020" },
    { name: "Olive Green", hexValue: "#3D5A45" },
    { name: "Powder Blue", hexValue: "#B0E0E6" },
  ];

  const colors: Record<string, any> = {};
  for (const c of colorsData) {
    colors[c.name] = await prisma.color.create({ data: c });
  }

  const clothingSizesData = [
    { name: "Extra Small", value: "XS", category: "CLOTHING" },
    { name: "Small", value: "S", category: "CLOTHING" },
    { name: "Medium", value: "M", category: "CLOTHING" },
    { name: "Large", value: "L", category: "CLOTHING" },
    { name: "Extra Large", value: "XL", category: "CLOTHING" },
  ];

  const clothingSizes: Record<string, any> = {};
  for (const s of clothingSizesData) {
    clothingSizes[s.value] = await prisma.size.create({ data: s });
  }

  const footwearSizesData = [
    { name: "US 8", value: "US-8", category: "FOOTWEAR" },
    { name: "US 9", value: "US-9", category: "FOOTWEAR" },
    { name: "US 10", value: "US-10", category: "FOOTWEAR" },
    { name: "US 11", value: "US-11", category: "FOOTWEAR" },
    { name: "US 12", value: "US-12", category: "FOOTWEAR" },
  ];

  const footwearSizes: Record<string, any> = {};
  for (const s of footwearSizesData) {
    footwearSizes[s.value] = await prisma.size.create({ data: s });
  }

  const accessorySizesData = [
    { name: "One Size", value: "O/S", category: "ACCESSORIES" },
  ];

  const accessorySizes: Record<string, any> = {};
  for (const s of accessorySizesData) {
    accessorySizes[s.value] = await prisma.size.create({ data: s });
  }

  // 4. Seed Categories and Subcategories
  console.log("Seeding categories and subcategories...");
  const categoriesData = [
    {
      name: "Men",
      slug: "men",
      description: "Premium menswear including tailoring, outerwear, and everyday essentials.",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=600&auto=format&fit=crop",
      subcategories: [
        { name: "Outerwear", slug: "men-outerwear" },
        { name: "Shirts", slug: "men-shirts" },
        { name: "Pants", slug: "men-pants" },
        { name: "Footwear", slug: "men-footwear" },
      ],
    },
    {
      name: "Women",
      slug: "women",
      description: "Sophisticated womenswear ranging from luxury silk dresses to classic outerwear.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
      subcategories: [
        { name: "Dresses", slug: "women-dresses" },
        { name: "Tops", slug: "women-tops" },
        { name: "Skirts & Pants", slug: "women-skirts-pants" },
        { name: "Footwear", slug: "women-footwear" },
      ],
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Exquisite leather bags, jewelry, and luxury sunglasses.",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop",
      subcategories: [
        { name: "Bags", slug: "accessories-bags" },
        { name: "Jewelry", slug: "accessories-jewelry" },
        { name: "Eyewear", slug: "accessories-eyewear" },
      ],
    },
  ];

  const categoryMap: Record<string, any> = {};
  const subcategoryMap: Record<string, any> = {};

  for (const catData of categoriesData) {
    const category = await prisma.category.create({
      data: {
        name: catData.name,
        slug: catData.slug,
        description: catData.description,
        image: catData.image,
      },
    });
    categoryMap[catData.slug] = category;

    for (const subData of catData.subcategories) {
      const subcategory = await prisma.subcategory.create({
        data: {
          name: subData.name,
          slug: subData.slug,
          categoryId: category.id,
        },
      });
      subcategoryMap[subData.slug] = subcategory;
    }
  }

  // 5. Seed Products
  console.log("Seeding products...");
  const productsData = [
    // --- MEN'S ---
    {
      name: "Men's Classic Leather Jacket",
      slug: "mens-classic-leather-jacket",
      sku: "M-LTHR-JKT-01",
      description: "Crafted from full-grain lambskin leather, this timeless jacket features premium metal hardware, structured shoulders, and a clean silhouette. Designed to age beautifully, it is the ultimate wardrobe staple for a modern gentleman.",
      shortDescription: "Timeless full-grain lambskin leather jacket with premium hardware.",
      brand: "Vogue Homme",
      gender: "MEN",
      basePrice: 299.99,
      salePrice: 249.99,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: false,
      isTrending: true,
      material: "100% Lambskin Leather, Polyester Lining",
      careInstructions: "Professional leather clean only. Store in a cool, dry place on a padded hanger.",
      categorySlug: "men",
      subcategorySlug: "men-outerwear",
      images: [
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["leather", "jacket", "outerwear", "vintage"],
      sizesList: ["S", "M", "L", "XL"],
      colorsList: ["Midnight Black", "Camel Tan"]
    },
    {
      name: "Men's Slim Fit Chinos",
      slug: "mens-slim-fit-chinos",
      sku: "M-SLM-CHN-02",
      description: "Cut from ultra-soft cotton twill with a touch of elastane for comfortable stretch, these chinos offer a clean, slim profile suitable for both office and weekend wear.",
      shortDescription: "Tailored slim-fit chinos crafted from stretch cotton twill.",
      brand: "Essential Wear",
      gender: "MEN",
      basePrice: 59.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: false,
      material: "98% Cotton, 2% Elastane",
      careInstructions: "Machine wash cold with like colors. Tumble dry low.",
      categorySlug: "men",
      subcategorySlug: "men-pants",
      images: [
        "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["chinos", "pants", "slim-fit", "casual"],
      sizesList: ["S", "M", "L", "XL"],
      colorsList: ["Charcoal Grey", "Camel Tan", "Classic Navy"]
    },
    {
      name: "Men's Cotton Oxford Shirt",
      slug: "mens-cotton-oxford-shirt",
      sku: "M-CTN-OXF-03",
      description: "The classic Oxford button-down, featuring a structured collar, high-density cotton weave, and mother-of-pearl buttons. Highly breathable and exceptionally durable.",
      shortDescription: "Classic cotton Oxford shirt with button-down collar.",
      brand: "Vogue Homme",
      gender: "MEN",
      basePrice: 69.99,
      salePrice: 49.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: true,
      material: "100% Pima Cotton",
      careInstructions: "Machine wash warm, iron while damp for best results.",
      categorySlug: "men",
      subcategorySlug: "men-shirts",
      images: [
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["oxford", "shirt", "cotton", "smart-casual"],
      sizesList: ["S", "M", "L", "XL"],
      colorsList: ["Pristine White", "Powder Blue"]
    },
    {
      name: "Men's Wool Trench Coat",
      slug: "mens-wool-trench-coat",
      sku: "M-WOL-TRN-04",
      description: "A double-breasted luxury overcoat woven from high-grade virgin wool. Features adjustable cuffs, a matching belt, and deep inner utility pockets for maximum warmth and sophistication.",
      shortDescription: "Double-breasted trench coat in premium virgin wool.",
      brand: "Vogue Homme",
      gender: "MEN",
      basePrice: 349.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: true,
      isTrending: true,
      material: "80% Virgin Wool, 20% Nylon; Lining: 100% Viscose",
      careInstructions: "Dry clean only. Press with a cool iron if needed.",
      categorySlug: "men",
      subcategorySlug: "men-outerwear",
      images: [
        "https://images.unsplash.com/photo-1544923246-77307dd654cb?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["coat", "wool", "winter", "luxury"],
      sizesList: ["M", "L", "XL"],
      colorsList: ["Charcoal Grey", "Camel Tan", "Classic Navy"]
    },
    {
      name: "Men's Minimalist Sneakers",
      slug: "mens-minimalist-sneakers",
      sku: "M-MNM-SNK-05",
      description: "Low-top sneakers constructed from premium Italian full-grain leather. Finished with hand-stitched detailing, a clean rubber cupsole, and leather lining for supreme comfort.",
      shortDescription: "Minimalist Italian leather low-top sneakers.",
      brand: "Footwear Studio",
      gender: "MEN",
      basePrice: 129.99,
      salePrice: 99.99,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: false,
      isTrending: false,
      material: "Italian Calfskin Leather, Rubber Sole",
      careInstructions: "Wipe clean with a damp cloth. Use leather conditioner monthly.",
      categorySlug: "men",
      subcategorySlug: "men-footwear",
      images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["sneakers", "leather", "casual", "footwear"],
      sizesList: ["US-8", "US-9", "US-10", "US-11"],
      colorsList: ["Pristine White", "Midnight Black"]
    },
    {
      name: "Men's Cashmere Crewneck",
      slug: "mens-cashmere-crewneck",
      sku: "M-CSH-CRW-06",
      description: "Indulgently soft crewneck knitted from 100% fine-gauge Grade-A Mongolian cashmere. Extremely light yet exceptionally warm.",
      shortDescription: "Grade-A cashmere crewneck sweater.",
      brand: "Vogue Homme",
      gender: "MEN",
      basePrice: 149.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: true,
      material: "100% Grade-A Cashmere",
      careInstructions: "Hand wash cold with wool detergent. Dry flat in shade.",
      categorySlug: "men",
      subcategorySlug: "men-shirts",
      images: [
        "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["cashmere", "sweater", "knitwear", "luxury"],
      sizesList: ["S", "M", "L", "XL"],
      colorsList: ["Charcoal Grey", "Camel Tan", "Olive Green"]
    },
    {
      name: "Men's Tailored Suit Blazer",
      slug: "mens-tailored-suit-blazer",
      sku: "M-TLD-BLZ-07",
      description: "Modern slim-cut suit jacket with notch lapels, flap pockets, and twin vents. Crafted from breathable wool-blend fabric suitable for year-round styling.",
      shortDescription: "Slim-cut wool-blend tailored suit blazer.",
      brand: "Vogue Homme",
      gender: "MEN",
      basePrice: 199.99,
      salePrice: 159.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: false,
      material: "60% Wool, 38% Polyester, 2% Lycra",
      careInstructions: "Dry clean only. Hang on standard suit hanger.",
      categorySlug: "men",
      subcategorySlug: "men-outerwear",
      images: [
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["blazer", "tailoring", "formal", "suit"],
      sizesList: ["S", "M", "L", "XL"],
      colorsList: ["Midnight Black", "Classic Navy"]
    },

    // --- WOMEN'S ---
    {
      name: "Women's Silk Slip Dress",
      slug: "womens-silk-slip-dress",
      sku: "W-SLK-DRS-08",
      description: "Cut on the bias to drape gracefully over the body, this premium slip dress is crafted from heavy-weight mulberry silk satin. Features adjustable spaghetti straps and a cowl neck.",
      shortDescription: "Elegant bias-cut mulberry silk satin slip dress.",
      brand: "Vogue Atelier",
      gender: "WOMEN",
      basePrice: 189.99,
      salePrice: 149.99,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: true,
      isTrending: true,
      material: "100% Mulberry Silk (19 Momme)",
      careInstructions: "Hand wash cold with silk detergent or dry clean. Do not wring.",
      categorySlug: "women",
      subcategorySlug: "women-dresses",
      images: [
        "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["silk", "dress", "slip-dress", "evening"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Burgundy Crimson", "Midnight Black", "Pristine White"]
    },
    {
      name: "Women's Classic Trench Coat",
      slug: "womens-classic-trench-coat",
      sku: "W-CLS-TRN-09",
      description: "Our signature double-breasted trench coat. Crafted from water-resistant cotton gabardine, featuring epaulettes, rain guard, and double horn-button accents.",
      shortDescription: "Water-resistant double-breasted cotton gabardine trench.",
      brand: "Vogue Atelier",
      gender: "WOMEN",
      basePrice: 249.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: false,
      isTrending: true,
      material: "100% Cotton Gabardine; Lining: Cotton Plaid",
      careInstructions: "Dry clean only. Re-waterproof periodically.",
      categorySlug: "women",
      subcategorySlug: "women-dresses",
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["trench", "coat", "outerwear", "gabardine"],
      sizesList: ["S", "M", "L"],
      colorsList: ["Camel Tan", "Midnight Black"]
    },
    {
      name: "Women's Cashmere Turtleneck",
      slug: "womens-cashmere-turtleneck",
      sku: "W-CSH-TRT-10",
      description: "Luxuriously thick ribbed knit turtleneck crafted from organic Mongolian cashmere. Features balloon sleeves and extended ribbed cuffs for a cosy, high-fashion winter aesthetic.",
      shortDescription: "Ribbed knit turtleneck sweater in organic cashmere.",
      brand: "Knit & Co.",
      gender: "WOMEN",
      basePrice: 159.99,
      salePrice: 129.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: false,
      material: "100% Organic Cashmere",
      careInstructions: "Dry clean or gentle hand wash. Lay flat to dry.",
      categorySlug: "women",
      subcategorySlug: "women-tops",
      images: [
        "https://images.unsplash.com/photo-1574164904299-3a102b110380?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["cashmere", "knitwear", "turtleneck", "winter"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Camel Tan", "Charcoal Grey", "Pristine White"]
    },
    {
      name: "Women's High-Rise Denim",
      slug: "womens-high-rise-denim",
      sku: "W-HR-DEN-11",
      description: "High-rise, wide-leg jeans in structured Japanese selvedge denim. Designed to sit high on the waist and relax through the leg, creating an elongated silhouette.",
      shortDescription: "Wide-leg high-rise jeans in raw Japanese denim.",
      brand: "Denim Lab",
      gender: "WOMEN",
      basePrice: 89.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: true,
      material: "100% Cotton Selvedge Denim",
      careInstructions: "Wash sparingly inside out in cold water. Hang dry.",
      categorySlug: "women",
      subcategorySlug: "women-skirts-pants",
      images: [
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["denim", "jeans", "wide-leg", "high-rise"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Classic Navy", "Charcoal Grey"]
    },
    {
      name: "Women's Tailored Trouser Suit",
      slug: "womens-tailored-trouser-suit",
      sku: "W-TLD-TRU-12",
      description: "High-waisted trousers featuring single front pleats, pressed creases, and structured waistband. Part of our capsule suiting collection.",
      shortDescription: "Tailored high-waisted pleated suit trousers.",
      brand: "Vogue Atelier",
      gender: "WOMEN",
      basePrice: 119.99,
      salePrice: 89.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: false,
      material: "70% Polyester, 25% Rayon, 5% Spandex",
      careInstructions: "Dry clean recommended. Cool iron.",
      categorySlug: "women",
      subcategorySlug: "women-skirts-pants",
      images: [
        "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["trousers", "suiting", "formal", "office"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Midnight Black", "Charcoal Grey"]
    },
    {
      name: "Women's Leather Ankle Boots",
      slug: "womens-leather-ankle-boots",
      sku: "W-LTH-BOT-13",
      description: "Handcrafted Chelsea boots with clean square toes, block heels, and elasticated side gussets. Features pull tabs and memory-foam cushioned leather insoles.",
      shortDescription: "Chic leather block-heel Chelsea ankle boots.",
      brand: "Footwear Studio",
      gender: "WOMEN",
      basePrice: 149.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: true,
      isTrending: true,
      material: "100% Calfskin Leather Upper, Leather Insole, Wood Heel",
      careInstructions: "Condition leather regularly. Store with boot trees.",
      categorySlug: "women",
      subcategorySlug: "women-footwear",
      images: [
        "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["boots", "leather", "chelsea", "shoes"],
      sizesList: ["US-8", "US-9", "US-10"],
      colorsList: ["Midnight Black", "Camel Tan"]
    },
    {
      name: "Women's Oversized Linen Shirt",
      slug: "womens-oversized-linen-shirt",
      sku: "W-OVS-LIN-14",
      description: "Lightweight and highly breathable shirt spun from French organic flax linen. Designed for a relaxed, oversized silhouette with dropped shoulders.",
      shortDescription: "Breathable oversized French linen button-up shirt.",
      brand: "Knit & Co.",
      gender: "WOMEN",
      basePrice: 79.99,
      salePrice: 59.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: false,
      material: "100% Organic Linen",
      careInstructions: "Machine wash cold on gentle cycle. Hang damp to minimize creases.",
      categorySlug: "women",
      subcategorySlug: "women-tops",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["linen", "shirt", "summer", "oversized"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Pristine White", "Powder Blue"]
    },
    {
      name: "Women's Summer Maxi Dress",
      slug: "womens-summer-maxi-dress",
      sku: "W-SMR-MXI-15",
      description: "A sweeping maxi dress with a tiered skirt, shirred bodice, and delicate tie shoulder straps. Made from organic cotton voile, it is lightweight, breathable, and perfect for warm summer days.",
      shortDescription: "Breathable organic cotton maxi dress with shirred bodice.",
      brand: "Vogue Atelier",
      gender: "WOMEN",
      basePrice: 139.99,
      salePrice: 119.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: true,
      material: "100% Organic Cotton Voile; Lining: Cotton",
      careInstructions: "Machine wash cold, delicate cycle. Iron warm if needed.",
      categorySlug: "women",
      subcategorySlug: "women-dresses",
      images: [
        "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["maxi-dress", "summer", "floral", "cotton"],
      sizesList: ["XS", "S", "M", "L"],
      colorsList: ["Pristine White", "Burgundy Crimson", "Powder Blue"]
    },

    // --- ACCESSORIES ---
    {
      name: "Classic Leather Tote Bag",
      slug: "classic-leather-tote-bag",
      sku: "A-LTH-TOT-16",
      description: "An elegant, structured tote bag crafted from scratch-resistant Saffiano leather. Designed with a spacious central compartment, zipped tech sleeve, and secure magnetic closure.",
      shortDescription: "Scratch-resistant Saffiano leather structured tote.",
      brand: "Maison Luxe",
      gender: "UNISEX",
      basePrice: 219.99,
      salePrice: 189.99,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: false,
      isTrending: true,
      material: "Saffiano Calf Leather, Cotton Twill Lining",
      careInstructions: "Wipe with a dry soft cloth. Use leather protector.",
      categorySlug: "accessories",
      subcategorySlug: "accessories-bags",
      images: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["tote", "leather", "bag", "work-wear"],
      sizesList: ["O/S"],
      colorsList: ["Midnight Black", "Camel Tan"]
    },
    {
      name: "Premium Leather Belt",
      slug: "premium-leather-belt",
      sku: "A-PRM-BLT-17",
      description: "A classic leather belt made from English bridle leather, finished with a solid brass buckle. Individually hand-finished edges.",
      shortDescription: "English bridle leather belt with solid brass buckle.",
      brand: "Maison Luxe",
      gender: "UNISEX",
      basePrice: 49.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: false,
      isTrending: false,
      material: "Bridle Leather, Brass Hardware",
      careInstructions: "Wipe clean with soft cloth. Apply neutral leather wax.",
      categorySlug: "accessories",
      subcategorySlug: "accessories-jewelry",
      images: [
        "https://images.unsplash.com/photo-1624222247344-550fb8052141?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["belt", "leather", "accessory"],
      sizesList: ["O/S"],
      colorsList: ["Midnight Black", "Camel Tan"]
    },
    {
      name: "Sleek Acetate Sunglasses",
      slug: "sleek-acetate-sunglasses",
      sku: "A-SLK-SUN-18",
      description: "Handmade square frames crafted from high-quality cellulose acetate. Fitted with category 3 polarized lenses providing complete UVA/UVB protection.",
      shortDescription: "Handmade acetate frames with polarized lenses.",
      brand: "Maison Luxe",
      gender: "UNISEX",
      basePrice: 89.99,
      salePrice: 69.99,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: true,
      material: "Cellulose Acetate, UV400 CR39 Lenses",
      careInstructions: "Clean lenses with microfibre cloth. Store in leather case.",
      categorySlug: "accessories",
      subcategorySlug: "accessories-eyewear",
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["sunglasses", "eyewear", "summer"],
      sizesList: ["O/S"],
      colorsList: ["Midnight Black", "Charcoal Grey"]
    },
    {
      name: "Minimalist Gold Hoop Earrings",
      slug: "minimalist-gold-hoops",
      sku: "A-MNM-GLD-19",
      description: "Thick, lightweight hoops plated with 18k yellow gold over sterling silver. Highly polished finish with secure click closures. Hypoallergenic.",
      shortDescription: "18k gold-plated sterling silver hoop earrings.",
      brand: "Maison Luxe",
      gender: "WOMEN",
      basePrice: 59.99,
      salePrice: null,
      status: "ACTIVE",
      isFeatured: false,
      isNewArrival: true,
      isTrending: false,
      material: "18k Yellow Gold Plated 925 Sterling Silver",
      careInstructions: "Avoid contact with perfumes and water. Store in jewellery pouch.",
      categorySlug: "accessories",
      subcategorySlug: "accessories-jewelry",
      images: [
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["hoops", "gold", "earrings", "jewelry"],
      sizesList: ["O/S"],
      colorsList: ["Pristine White"] // Mocking color selection since plated gold is yellow
    },
    {
      name: "Chronograph Steel Watch",
      slug: "chronograph-steel-watch",
      sku: "A-CRN-WTH-20",
      description: "A luxury watch made from surgical-grade stainless steel. Featuring sapphire crystal glass, three sub-dials, date display, and Japanese quartz movement. Waterproof up to 50m.",
      shortDescription: "Luxury chronograph watch in surgical stainless steel.",
      brand: "Maison Luxe",
      gender: "MEN",
      basePrice: 199.99,
      salePrice: 149.99,
      status: "ACTIVE",
      isFeatured: true,
      isNewArrival: false,
      isTrending: true,
      material: "316L Stainless Steel, Sapphire Glass",
      careInstructions: "Wipe down with microfibre cloth. Pressure test seals every 2 years.",
      categorySlug: "accessories",
      subcategorySlug: "accessories-jewelry",
      images: [
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop"
      ],
      tags: ["watch", "chronograph", "steel", "timepiece"],
      sizesList: ["O/S"],
      colorsList: ["Midnight Black", "Charcoal Grey"]
    }
  ];

  for (const item of productsData) {
    const category = categoryMap[item.categorySlug];
    const subcategory = subcategoryMap[item.subcategorySlug];

    const product = await prisma.product.create({
      data: {
        name: item.name,
        slug: item.slug,
        sku: item.sku,
        description: item.description,
        shortDescription: item.shortDescription,
        brand: item.brand,
        gender: item.gender,
        basePrice: item.basePrice,
        salePrice: item.salePrice,
        status: item.status,
        isFeatured: item.isFeatured,
        isNewArrival: item.isNewArrival,
        isTrending: item.isTrending,
        material: item.material,
        careInstructions: item.careInstructions,
        categoryId: category.id,
        subcategoryId: subcategory.id,
      },
    });

    // Create Tags
    for (const tagName of item.tags) {
      await prisma.productTag.create({
        data: {
          name: tagName,
          productId: product.id,
        },
      });
    }

    // Create Images
    for (let index = 0; index < item.images.length; index++) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: item.images[index],
          alt: `${item.name} Image ${index + 1}`,
          order: index,
        },
      });
    }

    // Create Variants (Sizes x Colors combo)
    for (const sizeVal of item.sizesList) {
      // Find size record
      let sizeRecord = clothingSizes[sizeVal] || footwearSizes[sizeVal] || accessorySizes[sizeVal];
      if (!sizeRecord) continue;

      for (const colorName of item.colorsList) {
        const colorRecord = colors[colorName];
        if (!colorRecord) continue;

        await prisma.productVariant.create({
          data: {
            productId: product.id,
            sizeId: sizeRecord.id,
            colorId: colorRecord.id,
            sku: `${product.sku}-${sizeVal}-${colorName.substring(0, 3).toUpperCase()}`,
            stock: 25, // Default initial stock
          },
        });
      }
    }
  }

  // 6. Seed Coupons
  console.log("Seeding coupons...");
  await prisma.coupon.create({
    data: {
      code: "WELCOME10",
      discountType: DiscountType.PERCENT,
      value: 10.0,
      minOrderValue: 50.0,
      maxDiscount: 20.0,
      startDate: new Date("2026-01-01"),
      endDate: new Date("2027-12-31"),
      isActive: true,
      usageLimit: 500,
    },
  });

  await prisma.coupon.create({
    data: {
      code: "VOGUE50",
      discountType: DiscountType.FIXED,
      value: 50.0,
      minOrderValue: 200.0,
      startDate: new Date("2026-01-01"),
      endDate: new Date("2027-12-31"),
      isActive: true,
      usageLimit: 100,
    },
  });

  // 7. Seed Reviews
  console.log("Seeding sample reviews...");
  const firstProduct = await prisma.product.findFirst();
  if (firstProduct) {
    await prisma.review.create({
      data: {
        productId: firstProduct.id,
        userId: customer.id,
        rating: 5,
        comment: "Absolutely outstanding quality. The leather smells premium and fits exactly as expected. Highly recommend!",
        isApproved: true,
      },
    });
  }

  console.log("Database seeded successfully!");
  console.log("-----------------------------------------");
  console.log("Development Login Credentials:");
  console.log("Admin User:");
  console.log("  Email: admin@vogueboutique.com");
  console.log("  Password: AdminPassword123!");
  console.log("Customer User:");
  console.log("  Email: customer@vogueboutique.com");
  console.log("  Password: CustomerPassword123!");
  console.log("-----------------------------------------");
}

main()
  .catch((e) => {
    console.error("Error during seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
