"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="h-screen flex flex-col justify-center px-6 lg:px-24">
      <motion.h1 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-[8vw] font-black uppercase tracking-tighter text-center"
      >
        Lets <span className="text-zinc-800 outline-text">Move.</span>
      </motion.h1>
      
      <div className="mt-20 flex flex-col items-center">
        <a href="mailto:erharshvardhan.chess@gmail.com" className="text-2xl md:text-5xl font-light hover:text-[#7000ff] transition-colors duration-500 underline underline-offset-10 mb-12">
          erharshvardhan.chess@gmail.com
        </a>
        
        <div className="flex gap-12 font-mono text-sm uppercase tracking-widest text-zinc-500">
          <a href="https://github.com/harshgambit" className="hover:text-white">Github</a>
          <a href="#" className="hover:text-white">LinkedIn</a>
          <a href="/chess" className="hover:text-white">FIDE Profile</a>
        </div>
      </div>
    </main>
  );
}