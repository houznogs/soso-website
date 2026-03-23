"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { SITE_CONFIG } from "@/lib/constants/site";

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenu, setMobileMenu] = useState({
    open: false,
    path: pathname,
  });

  const isOpen = mobileMenu.open && mobileMenu.path === pathname;

  function toggleMobileMenu() {
    setMobileMenu((current) => {
      if (current.open) {
        return { open: false, path: pathname };
      }

      return { open: true, path: pathname };
    });
  }

  return (
    <header className="border-b border-orange-100 bg-white/90 backdrop-blur">
      <Container className="py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="rounded-md text-lg font-semibold tracking-tight text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
          >
            {SITE_CONFIG.name}
          </Link>

          <button
            type="button"
            onClick={toggleMobileMenu}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 md:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            aria-controls="mobile-main-nav"
          >
            Menu
          </button>

          <nav
            className="hidden items-center gap-2 md:flex"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-orange-100 text-orange-700"
                      : "text-gray-700 hover:bg-gray-100"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {isOpen ? (
          <nav
            id="mobile-main-nav"
            className="mt-4 flex flex-col gap-2 border-t border-orange-100 pt-4 md:hidden"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-orange-100 text-orange-700"
                      : "text-gray-700 hover:bg-gray-100"
                  } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2`}
                  onClick={() => setMobileMenu({ open: false, path: pathname })}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </Container>
    </header>
  );
}
