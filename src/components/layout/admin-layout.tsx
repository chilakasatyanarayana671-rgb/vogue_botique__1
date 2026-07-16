"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  ShoppingBag,
  FolderOpen,
  ClipboardList,
  Tag,
  ArrowLeft,
  LogOut,
  ShieldCheck,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();

  const isAdmin = session?.user?.role === "ADMIN";

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=" + encodeURIComponent(pathname));
    }
  }, [status, router, pathname]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse flex flex-col items-center gap-3">
          <div className="h-6 bg-secondary w-24 rounded" />
          <div className="h-4 bg-secondary w-40 rounded" />
        </div>
      </div>
    );
  }

  if (status === "authenticated" && !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 text-center gap-4">
        <ShieldCheck className="h-16 w-16 text-rose-600 animate-bounce" />
        <h1 className="font-serif text-2xl font-bold">Access Denied</h1>
        <p className="text-sm text-muted-foreground max-w-sm">
          You do not have administrative privileges to access the admin console dashboard.
        </p>
        <Link
          href="/"
          className="px-6 py-2.5 bg-primary text-primary-foreground text-xs uppercase font-semibold tracking-wider rounded hover:bg-primary/95 transition-colors"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  const navItems = [
    { name: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: ShoppingBag },
    { name: "Categories", href: "/admin/categories", icon: FolderOpen },
    { name: "Orders", href: "/admin/orders", icon: ClipboardList },
    { name: "Coupons", href: "/admin/coupons", icon: Tag },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 bg-primary text-primary-foreground shrink-0 flex flex-col justify-between p-6 border-r border-border/20">
        <div className="space-y-8">
          {/* Brand Header */}
          <div className="border-b border-border/20 pb-4">
            <Link href="/" className="font-serif text-2xl font-bold tracking-widest text-primary-foreground">
              VOGUE
            </Link>
            <span className="block text-[9px] uppercase tracking-widest text-accent font-bold mt-1">
              Admin Console
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "opacity-80 hover:opacity-100 hover:bg-secondary/15"
                  )}
                >
                  <item.icon className="h-4.5 w-4.5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Action buttons */}
        <div className="border-t border-border/20 pt-6 mt-8 space-y-3">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2 text-xs font-semibold uppercase tracking-wider opacity-80 hover:opacity-100 hover:bg-secondary/15 rounded-md"
          >
            <ArrowLeft className="h-4 w-4" />
            Shop Front
          </Link>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-3 w-full text-left px-3 py-2 text-xs font-semibold uppercase tracking-wider text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 rounded-md"
          >
            <LogOut className="h-4 w-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Admin Content area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl">
        {children}
      </main>
    </div>
  );
}
