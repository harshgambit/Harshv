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
    <nav className="fixed top-8 left-0 w-full z-50 flex justify-center mix-blend-difference">
      <div className="flex gap-6 md:gap-10 bg-white/5 backdrop-blur-xl px-8 py-4 rounded-full border border-white/10">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="relative group">
            <span className={`text-[10px] md:text-xs font-bold uppercase tracking-widest transition-colors ${
              pathname === link.href ? "text-white" : "text-zinc-500 group-hover:text-white"
            }`}>
              {link.label}
            </span>
            {pathname === link.href && (
              <motion.div 
                layoutId="nav-dot" 
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#7000ff] rounded-full" 
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
}