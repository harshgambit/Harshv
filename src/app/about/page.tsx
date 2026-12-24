"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Lightbulb, Target } from "lucide-react";

const principles = [
  { icon: <Compass size={19} />, title: "Think in systems", text: "Understand the bigger picture before choosing the tools or writing the first line." },
  { icon: <Lightbulb size={19} />, title: "Learn by building", text: "Turn research and experimentation into working prototypes and useful products." },
  { icon: <Target size={19} />, title: "Build with intent", text: "Prioritise clarity, reliability, performance and real-world usefulness." },
];

export default function About() {
  const reduceMotion = useReducedMotion() ?? true;
  return (
    <main className="aurora-bg min-h-screen px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .6 }}>
          <p className="eyebrow mb-6">A little about me</p>
          <h1 className="display-heading max-w-4xl text-6xl font-semibold sm:text-8xl">Curious by nature.<br /><span className="text-[#a78bfa]">Builder by choice.</span></h1>
        </motion.div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-6 text-lg leading-9 text-[#c4c4cc]">
            <p>I’m <strong className="font-semibold text-[#7000ff]">Harshvardhan Verma</strong> — a founder-minded developer drawn to technology, entrepreneurship and solving practical problems.</p>
            <p>My interests span web development, backend systems, AI-powered tools, cloud platforms and cybersecurity. I enjoy connecting these disciplines to shape products that are useful, thoughtful and built to grow.</p>
            <p>Outside the build cycle, chess keeps me curious about strategy, pattern recognition and thinking several moves ahead.</p>
            <a href="https://github.com/harshgambit" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#a78bfa] hover:text-[#7000ff]">Explore my GitHub <ArrowUpRight size={16} /></a>
          </div>
          <div className="glass rounded-3xl p-6 sm:p-8">
            <p className="eyebrow mb-7">How I approach work</p>
            <div className="space-y-7">
              {principles.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#211832] text-[#a78bfa]">{item.icon}</div>
                  <div><h2 className="font-semibold text-[#f4f4f5]">{item.title}</h2><p className="mt-1 text-sm leading-6 text-[#a1a1aa]">{item.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
