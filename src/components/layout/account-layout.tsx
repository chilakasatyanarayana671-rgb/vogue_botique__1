"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MainLayout from "./main-layout";
import { User, MapPin, ShoppingBag, ArrowLeft, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const navigation = [
    { name: "My Profile", href: "/account/profile", icon: User },
    { name: "Address Book", href: "/account/addresses", icon: MapPin },
    { name: "Order History", href: "/account/orders", icon: ShoppingBag },
  ];

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          {/* Account Navigation Sidebar */}
          <aside className="bg-card border border-border/40 rounded-lg p-5 shadow-sm space-y-6">
            <div className="border-b border-border pb-4">
              <span className="text-[10px] uppercase tracking-widest text-accent font-bold">My Account</span>
              <h2 className="text-base font-bold text-foreground mt-0.5">Control Panel</h2>
            </div>
            
            <nav className="flex flex-col space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 px-3 py-2 text-sm rounded-md transition-colors font-medium",
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    <item.icon className="h-4.5 w-4.5" />
                    {item.name}
                  </Link>
                );
              })}

              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-2.5 w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-md transition-colors mt-2 pt-3 border-t border-border"
              >
                <LogOut className="h-4.5 w-4.5" />
                Sign Out
              </button>
            </nav>
          </aside>

          {/* Account Page Views */}
          <div className="md:col-span-3 bg-card border border-border/40 rounded-lg p-6 sm:p-8 shadow-sm">
            {children}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
