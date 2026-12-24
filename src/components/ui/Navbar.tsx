"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Work" },
  { href: "/chess", label: "Chess" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-4 z-50 w-full px-3 sm:top-8 sm:px-4">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex w-max max-w-[calc(100vw-1.5rem)] touch-pan-x items-center justify-start overflow-x-auto overscroll-x-contain rounded-full border border-white/10 bg-white/5 px-5 py-3 shadow-xl shadow-black/10 backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:max-w-[calc(100vw-2rem)] sm:px-8 sm:py-4"
      >
        <div className="flex shrink-0 items-center gap-5 sm:gap-8 md:gap-10">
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
                className="group relative shrink-0 py-1 outline-none focus-visible:ring-2 focus-visible:ring-[#7000ff] focus-visible:ring-offset-4 focus-visible:ring-offset-black"
              >
                <span
                  className={`whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.14em] transition-colors sm:text-xs sm:tracking-widest ${
                    isActive ? "text-white" : "text-zinc-500 group-hover:text-white"
                  }`}
                >
                  {link.label}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#7000ff]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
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
