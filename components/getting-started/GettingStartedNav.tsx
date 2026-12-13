"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/getting-started", label: "Setup" },
  { href: "/getting-started/features", label: "Features" },
  { href: "/getting-started/tips", label: "Tips & Scoring" },
  { href: "/getting-started/faq", label: "FAQ" },
];

export default function GettingStartedNav() {
  const pathname = usePathname();
  return (
    <nav
      className="flex items-center gap-1 overflow-x-auto scrollbar-none"
      aria-label="Getting started sections"
    >
      {links.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active
                ? "bg-accent text-black"
                : "text-text-muted hover:text-text"
            }`}
            aria-current={active ? "page" : undefined}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
