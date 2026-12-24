"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Toolkit" },
  { href: "/projects", label: "Projects" },
  { href: "/chess", label: "Chess" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav aria-label="Main navigation" className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 sm:rounded-full sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Harshvardhan home">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#203d34] text-sm font-bold text-white">H</span>
          <span className="text-sm font-semibold tracking-tight">HARSHVARDHAN<span className="text-[#6b9c89]">.</span></span>
        </Link>
        <div className="ml-4 flex max-w-[68%] items-center gap-4 overflow-x-auto sm:gap-6">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap py-1 text-[10px] font-semibold uppercase tracking-[.13em] transition-colors sm:text-[11px] ${active ? "text-[#3d806b]" : "text-[#74817c] hover:text-[#203d34]"}`}>
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
