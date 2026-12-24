"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Braces, Cloud, Code2, Database, LockKeyhole, Sparkles, Workflow } from "lucide-react";

const groups = [
  { icon: <Code2 />, title: "Frontend", items: ["HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { icon: <Braces />, title: "Backend & programming", items: ["Node.js", "Express", "Python", "REST APIs"] },
  { icon: <Database />, title: "Data", items: ["PostgreSQL", "MongoDB", "SQL fundamentals"] },
  { icon: <Cloud />, title: "Cloud & delivery", items: ["Vercel", "Git & GitHub", "Deployment workflows", "Linux fundamentals"] },
  { icon: <Sparkles />, title: "AI & automation", items: ["AI product concepts", "API integrations", "Workflow automation"] },
  { icon: <LockKeyhole />, title: "Security", items: ["Web security fundamentals", "Secure development practices"] },
];

export default function Skills() {
  const reduceMotion = useReducedMotion() ?? true;
  return (
    <main className="aurora-bg min-h-screen px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-6">Tools, technologies & interests</p>
        <h1 className="display-heading text-6xl font-semibold sm:text-8xl">The <span className="text-[#6f9c8b]">toolkit.</span></h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-[#74817b]">A growing set of technologies I work with, explore and use while building digital products. This is a snapshot of focus areas, not a proficiency ranking.</p>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <motion.section key={group.title} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : .45, delay: reduceMotion ? 0 : index * .06 }} className="glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e3eee8] text-[#4b806e]">{group.icon}</div>
              <h2 className="mt-5 text-lg font-semibold text-[#2c453a]">{group.title}</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => <span key={item} className="rounded-full border border-[#dce7e0] bg-white/60 px-3 py-2 text-xs font-medium text-[#62756b]">{item}</span>)}
              </div>
            </motion.section>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-xs text-[#87928c]"><Workflow size={14} /> Always learning, testing and refining.</p>
      </div>
    </main>
  );
}
