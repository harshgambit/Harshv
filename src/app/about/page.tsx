"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="min-h-screen pt-40 pb-20 px-6 lg:px-24">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl"
      >
        <h1 className="text-[10vw] font-black uppercase leading-none mb-12">The Player.</h1>
        
        <div className="grid md:grid-cols-2 gap-20 items-start">
          <div className="space-y-8 text-xl text-zinc-400 font-light leading-relaxed">
            <p>
              I am <span className="text-white">Harsh Vardhan</span>, a CS Engineer specializing in high-performance web systems. 
              My journey started with a Polytechnic Diploma, giving me a deep technical foundation, which I am now scaling through a B.Tech degree.
            </p>
            <p>
              I believe in Positional Coding —structuring every line of code with the same strategic foresight used in tournament chess.
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-[#7000ff] mb-6">Education</h3>
              <ul className="space-y-8">
                <li>
                  <p className="text-2xl font-bold italic">B.Tech in CSE</p>
                  <p className="text-zinc-500">Sri Aurobindo Institute of Technology • 7.1 CGPA</p>
                </li>
                <li>
                  <p className="text-2xl font-bold italic">Polytechnic Diploma</p>
                  <p className="text-zinc-500">Shri Vaishnav Polytechnic College • 7.7 SGPA</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}