"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/chess", label: "Chess" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-7xl flex-col gap-3 rounded-2xl border border-white/10 bg-[#0b0b0b]/90 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-6"
      >
        <Link
          href="/"
          aria-label="Harsh Vardhan — Home"
          className="flex items-center gap-3 self-center sm:self-auto"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7000ff]/60 text-xs font-black tracking-tight text-white">
            HV
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">
            Harsh Vardhan
          </span>
        </Link>

        <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-6 md:gap-8">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="group relative whitespace-nowrap py-2"
              >
                <span
                  className={`text-[9px] font-bold uppercase tracking-[0.12em] transition-colors sm:text-[10px] md:text-xs md:tracking-[0.16em] ${
                    isActive ? "text-white" : "text-zinc-500 group-hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#7000ff]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
