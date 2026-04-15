"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/data/site-data";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <span className="brand-mark">01</span>
        <span>{siteData.name}</span>
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              className={`nav-link ${isActive ? "active" : ""}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
