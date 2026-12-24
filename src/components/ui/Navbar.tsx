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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-full max-w-7xl flex-col gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]/95 px-4 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:rounded-full lg:px-6"
      >
        <Link
          href="/"
          aria-label="Harsh Vardhan — Home"
          className="flex shrink-0 items-center justify-center gap-3 self-center lg:justify-start"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7000ff]/60 text-xs font-black tracking-tight text-white">
            HV
          </span>
          <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-zinc-200">
            Harsh Vardhan
          </span>
        </Link>

        <div className="flex w-full min-w-0 items-center justify-start gap-6 overflow-x-auto overscroll-x-contain px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:w-auto lg:justify-end lg:gap-5 xl:gap-7">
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
                className="group relative shrink-0 py-2 outline-none focus-visible:ring-2 focus-visible:ring-[#7000ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0b0b0b]"
              >
                <span
                  className={`whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] transition-colors sm:text-[11px] lg:text-[10px] xl:text-xs ${isActive ? "text-white" : "text-zinc-400 group-hover:text-white"}`}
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
