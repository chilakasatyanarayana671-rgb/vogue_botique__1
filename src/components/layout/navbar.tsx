"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Settings,
  UserCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const cartItems = useCart((state) => state.items);
  const wishlistIds = useWishlist((state) => state.productIds);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const menuItems = [
    { name: "New Arrivals", href: "/collections/new-arrivals" },
    { name: "Trending", href: "/collections/trending" },
    { name: "Men", href: "/collections/men" },
    { name: "Women", href: "/collections/women" },
    { name: "Accessories", href: "/collections/accessories" },
    { name: "Sale", href: "/collections/sale", isPromo: true },
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors focus:outline-none"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Brand Logo */}
          <div className="flex-1 md:flex-initial flex justify-center md:justify-start">
            <Link href="/" className="font-serif text-2xl font-bold tracking-widest text-primary hover:opacity-90 transition-opacity">
              VOGUE
            </Link>
          </div>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium tracking-wide transition-colors relative py-2 group",
                  item.isPromo
                    ? "text-rose-600 hover:text-rose-800"
                    : "text-foreground/80 hover:text-foreground"
                )}
              >
                {item.name}
                <span className={cn(
                  "absolute bottom-0 left-0 w-full h-[1px] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300",
                  item.isPromo ? "bg-rose-600" : "bg-primary"
                )} />
              </Link>
            ))}
          </nav>

          {/* Search, Auth, Wishlist, Cart Actions */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Input Box */}
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center relative w-60">
              <input
                type="text"
                placeholder="Search collections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-1.5 rounded-full border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-background/50"
              />
              <button type="submit" className="absolute right-3 p-1 text-muted-foreground hover:text-foreground">
                <Search className="h-4 w-4" />
              </button>
            </form>

            <button
              onClick={() => {
                const searchBox = document.getElementById("search-dropdown");
                if (searchBox) searchBox.classList.toggle("hidden");
              }}
              className="lg:hidden p-2 rounded-full hover:bg-secondary transition-colors text-foreground"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              {status === "authenticated" ? (
                <div>
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-1 p-2 rounded-full hover:bg-secondary transition-colors text-foreground focus:outline-none"
                  >
                    <UserCheck className="h-5 w-5 text-accent" />
                    <ChevronDown className="h-3.5 w-3.5 opacity-60 hidden sm:block" />
                  </button>

                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-3 w-56 bg-card border border-border rounded-lg shadow-xl py-2 z-50 animate-fade-in">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-xs text-muted-foreground">Signed in as</p>
                        <p className="text-sm font-semibold truncate">{session.user?.name}</p>
                      </div>
                      
                      {session.user?.role === "ADMIN" && (
                        <Link
                          href="/admin/dashboard"
                          onClick={() => setIsProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                        >
                          <Settings className="h-4 w-4" />
                          Admin Dashboard
                        </Link>
                      )}

                      <Link
                        href="/account/profile"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                      >
                        <User className="h-4 w-4" />
                        My Profile
                      </Link>
                      
                      <Link
                        href="/account/orders"
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
                      >
                        <ShoppingBag className="h-4 w-4" />
                        My Orders
                      </Link>

                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="flex items-center gap-2.5 w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors border-t border-border mt-1"
                      >
                        <LogOut className="h-4 w-4" />
                        Log Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="p-2 rounded-full hover:bg-secondary transition-colors text-foreground flex items-center"
                >
                  <User className="h-5 w-5" />
                </Link>
              )}
            </div>

            {/* Wishlist Link */}
            <Link
              href="/wishlist"
              className="p-2 rounded-full hover:bg-secondary transition-colors text-foreground relative flex items-center"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* Cart Drawer Link */}
            <Link
              href="/cart"
              className="p-2 rounded-full hover:bg-secondary transition-colors text-foreground relative flex items-center"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Dropdown Mobile Search Trigger */}
        <div id="search-dropdown" className="hidden lg:hidden pb-4">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-10 py-2 rounded-lg border border-border text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary bg-background"
            />
            <button type="submit" className="absolute right-3 top-2.5 text-muted-foreground hover:text-foreground">
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-md animate-fade-in">
          <div className="flex items-center justify-between px-6 h-20 border-b border-border">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="font-serif text-2xl font-bold tracking-widest text-primary"
            >
              VOGUE
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-md hover:bg-secondary focus:outline-none"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="flex flex-col px-6 py-8 space-y-6">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-lg font-medium tracking-wide transition-colors",
                  item.isPromo ? "text-rose-600" : "text-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}

            <div className="border-t border-border pt-6 space-y-4">
              {status === "authenticated" ? (
                <>
                  <div className="px-1 py-2">
                    <p className="text-xs text-muted-foreground">Signed in as</p>
                    <p className="text-sm font-semibold truncate">{session.user?.name}</p>
                  </div>
                  {session.user?.role === "ADMIN" && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-2 text-md text-foreground"
                    >
                      <Settings className="h-5 w-5" />
                      Admin Dashboard
                    </Link>
                  )}
                  <Link
                    href="/account/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-md text-foreground"
                  >
                    <User className="h-5 w-5" />
                    My Profile
                  </Link>
                  <Link
                    href="/account/orders"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-md text-foreground"
                  >
                    <ShoppingBag className="h-5 w-5" />
                    My Orders
                  </Link>
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="flex items-center gap-2 text-md text-rose-600 w-full text-left"
                  >
                    <LogOut className="h-5 w-5" />
                    Log Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 text-md text-foreground font-semibold"
                >
                  <User className="h-5 w-5" />
                  Sign In / Register
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
