"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/dashboard", label: "Dashboard" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-blue-600">TechyMart</h1>
      <div className="flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "font-medium hover:text-blue-600 transition-colors",
              pathname === link.href ? "text-blue-600" : "text-gray-700"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
