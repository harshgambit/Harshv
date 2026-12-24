"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="flex min-h-screen flex-col justify-center px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-24">
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center text-[12vw] font-black uppercase tracking-tighter sm:text-[9vw] lg:text-[8vw]"
      >
        Let&apos;s <span className="text-zinc-800 outline-text">Move.</span>
      </motion.h1>

      <div className="mt-12 flex flex-col items-center sm:mt-20">
        <a
          href="mailto:erharshvardhan.chess@gmail.com"
          className="mb-10 break-all text-center text-xl font-light underline decoration-white/20 underline-offset-8 transition-colors duration-500 hover:text-[#7000ff] sm:mb-12 sm:text-3xl md:text-5xl"
        >
          erharshvardhan.chess@gmail.com
        </a>

        <div className="flex flex-wrap justify-center gap-x-7 gap-y-4 font-mono text-xs uppercase tracking-widest text-zinc-500 sm:gap-x-12 sm:text-sm">
          <a
            href="https://github.com/harshgambit"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Github ↗
          </a>
          <a href="/chess" className="transition-colors hover:text-white">
            Chess Profile
          </a>
        </div>
      </div>
    </main>
  );
}
