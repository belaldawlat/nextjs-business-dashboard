"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SearchBar } from "@/components/ui/search-bar";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/customers", label: "Customers" },
  { href: "/orders", label: "Orders" },
  { href: "/products", label: "Products" },
  { href: "/analytics", label: "Analytics" },
];

export function DashboardShell({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="flex min-h-screen">
        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-controls="dashboard-sidebar"
          aria-expanded={mobileMenuOpen}
          className="absolute left-4 top-4 z-50 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium lg:hidden"
        >
          Menu
        </button>

        {mobileMenuOpen ? (
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          />
        ) : null}

        <aside
          id="dashboard-sidebar"
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 bg-white/90 p-5 backdrop-blur transition-transform dark:border-slate-800 dark:bg-slate-950/90 lg:static lg:translate-x-0",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          )}
        >
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-lg font-semibold text-white">
              N
            </div>
            <div>
              <p className="text-sm font-semibold">Northstar Commerce</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise platform</p>
            </div>
          </div>

          <nav aria-label="Primary" className="space-y-1">
            {navigation.map((item) => {
              const isActive = item.href === pathname;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center rounded-xl px-3 py-2 text-sm font-medium transition hover:bg-slate-100 dark:hover:bg-slate-900",
                    isActive && "bg-sky-50 text-sky-700 dark:bg-slate-900 dark:text-sky-300",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
            <div className="flex items-center justify-between gap-4 px-4 py-3 lg:px-8">
              <div className="flex items-center gap-3">
                <SearchBar
                  label="Search business records"
                  placeholder="Search customers, orders, products"
                />
              </div>
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <div className="rounded-full bg-slate-900 px-3 py-1 text-sm text-white dark:bg-sky-500 dark:text-slate-950">
                  Ops Lead
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 p-4 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
