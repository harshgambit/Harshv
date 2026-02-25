"use client";
import { motion } from "framer-motion";
import { 
  SiC, SiCplusplus, SiJavascript, SiPython, SiReact, SiNodedotjs, 
  SiExpress, SiMongodb, SiPostgresql, SiGit, SiGithub, SiNumpy 
} from "react-icons/si";

const skills = [
  { name: "C", icon: <SiC />, level: 80 },
  { name: "C++", icon: <SiCplusplus />, level: 85 },
  { name: "JavaScript", icon: <SiJavascript />, level: 90 },
  { name: "Python", icon: <SiPython />, level: 85 },
  { name: "React.js", icon: <SiReact />, level: 95 },
  { name: "Node.js", icon: <SiNodedotjs />, level: 88 },
  { name: "Express", icon: <SiExpress />, level: 80 },
  { name: "MongoDB", icon: <SiMongodb />, level: 82 },
  { name: "SQL", icon: <SiPostgresql />, level: 75 },
  { name: "Git", icon: <SiGit />, level: 90 },
  { name: "NumPy", icon: <SiNumpy />, level: 70 },
];

export default function Skills() {
  return (
    <main className="min-h-screen pt-40 px-6 lg:px-24">
      <h1 className="text-[12vw] text-editorial mb-20">Toolkit</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.1, rotate: 2 }}
            className="group relative aspect-square bg-zinc-900/50 border border-zinc-800 rounded-2xl flex flex-col items-center justify-center transition-all hover:border-primary/50"
          >
            <div className="text-5xl mb-4 text-zinc-500 group-hover:text-primary transition-colors">
              {skill.icon}
            </div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-600 group-hover:text-white transition-colors">
              {skill.name}
            </span>
            {/* Subtle Proficiency Bar */}
            <div className="absolute bottom-4 left-4 right-4 h-[2px] bg-zinc-800">
               <motion.div 
                 initial={{ width: 0 }} 
                 whileInView={{ width: `${skill.level}%` }} 
                 className="h-full bg-primary" 
               />
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}