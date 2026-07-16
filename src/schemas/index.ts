import * as z from "zod";

// --- AUTH SCHEMAS ---
export const LoginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long." }),
});

export const RegisterSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters long." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters long." }),
  confirmPassword: z.string().min(6, { message: "Confirm password must be at least 6 characters." }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export const ForgotPasswordSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
});

export const ResetPasswordSchema = z.object({
  password: z.string().min(6, { message: "Password must be at least 6 characters long." }),
  confirmPassword: z.string().min(6, { message: "Confirm password must be at least 6 characters." }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

// --- CUSTOMER PROFILE & ADDRESS ---
export const ProfileSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters long." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  currentPassword: z.string().optional().or(z.literal("")),
  newPassword: z.string().min(6, { message: "Password must be at least 6 characters." }).optional().or(z.literal("")),
});

export const AddressSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  company: z.string().optional().or(z.literal("")),
  addressLine1: z.string().min(1, { message: "Address line 1 is required." }),
  addressLine2: z.string().optional().or(z.literal("")),
  city: z.string().min(1, { message: "City is required." }),
  state: z.string().min(1, { message: "State is required." }),
  postalCode: z.string().min(1, { message: "Postal code is required." }),
  country: z.string().min(1, { message: "Country is required." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number (min 10 digits)." }),
  isDefault: z.boolean().default(false),
});

// --- ADMIN DASHBOARD CRUD ---
export const CategorySchema = z.object({
  name: z.string().min(2, { message: "Category name must be at least 2 characters." }),
  slug: z.string().min(2, { message: "Slug must be at least 2 characters." }),
  description: z.string().optional().or(z.literal("")),
  image: z.string().url({ message: "Please provide a valid image URL." }).optional().or(z.literal("")),
});

export const SubcategorySchema = z.object({
  name: z.string().min(2, { message: "Subcategory name must be at least 2 characters." }),
  slug: z.string().min(2, { message: "Slug must be at least 2 characters." }),
  categoryId: z.string().min(1, { message: "Please select a parent category." }),
});

export const ProductVariantSchema = z.object({
  sizeId: z.string().min(1, { message: "Size selection is required." }),
  colorId: z.string().min(1, { message: "Color selection is required." }),
  sku: z.string().min(3, { message: "SKU is required." }),
  stock: z.coerce.number().int().nonnegative({ message: "Stock must be 0 or greater." }),
  price: z.coerce.number().positive({ message: "Price must be positive." }).optional().or(z.literal("")),
});

export const ProductSchema = z.object({
  name: z.string().min(2, { message: "Product name must be at least 2 characters." }),
  slug: z.string().min(2, { message: "Slug must be at least 2 characters." }),
  sku: z.string().min(3, { message: "Base SKU is required." }),
  description: z.string().min(10, { message: "Description must be at least 10 characters." }),
  shortDescription: z.string().min(5, { message: "Short description must be at least 5 characters." }),
  brand: z.string().min(1, { message: "Brand name is required." }),
  gender: z.enum(["MEN", "WOMEN", "UNISEX"]),
  basePrice: z.coerce.number().positive({ message: "Price must be positive." }),
  salePrice: z.coerce.number().positive({ message: "Sale price must be positive." }).nullable().optional(),
  status: z.enum(["DRAFT", "ACTIVE", "ARCHIVED"]).default("DRAFT"),
  isFeatured: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
  isTrending: z.boolean().default(false),
  material: z.string().optional().or(z.literal("")),
  careInstructions: z.string().optional().or(z.literal("")),
  categoryId: z.string().min(1, { message: "Category is required." }),
  subcategoryId: z.string().nullable().optional(),
  tags: z.array(z.string()).default([]),
  images: z.array(z.string().url({ message: "Must be a valid image URL." })).min(1, { message: "Provide at least 1 image." }),
  variants: z.array(ProductVariantSchema).default([]),
});

export const CouponSchema = z.object({
  code: z.string().min(3, { message: "Coupon code must be at least 3 characters." }),
  discountType: z.enum(["PERCENT", "FIXED"]),
  value: z.coerce.number().positive({ message: "Discount value must be positive." }),
  minOrderValue: z.coerce.number().nonnegative().nullable().optional(),
  maxDiscount: z.coerce.number().nonnegative().nullable().optional(),
  usageLimit: z.coerce.number().int().positive().nullable().optional(),
  perUserLimit: z.coerce.number().int().positive().default(1),
  startDate: z.string().min(1, { message: "Start date is required." }),
  endDate: z.string().min(1, { message: "End date is required." }),
  isActive: z.boolean().default(true),
});
