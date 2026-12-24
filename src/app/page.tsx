import Link from "next/link";

export default function Home() {
  return (
    <main className="h-screen flex flex-col justify-center px-6 lg:px-24 overflow-hidden relative selection:bg-[#7000ff] selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#7000ff] opacity-10 blur-[150px] rounded-full pointer-events-none" />
      
      {/* Top Meta Data */}
      <div className="flex justify-between items-center mb-12">
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
          India
        </p>
        <p className="text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
          FOUNDER · FULL-STACK DEVELOPER
        </p>
      </div>
      
      {/* Massive Editorial Typography */}
      <h1 className="text-[13vw] leading-[0.8] font-black uppercase tracking-tighter mix-blend-difference z-10">
        <span className="block text-zinc-800 hover:text-white transition-colors duration-700 cursor-default">
          CODE.
        </span>
        <span className="block ml-[10vw] text-[#7000ff] hover:scale-105 transition-transform duration-500 cursor-default">
          LOGIC.
        </span>
        <span className="block text-right text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
          CHESS.
        </span>
      </h1>

      {/* Bottom Info & CTA */}
      <div className="flex flex-col md:flex-row justify-between items-end mt-12 border-t border-zinc-900 pt-8 z-20">
        <div className="max-w-xl">
          <p className="text-zinc-400 text-lg font-light leading-relaxed">
            I’m Harsh Vardhan — a founder and full-stack developer with a FIDE-rated chess background. I build thoughtful digital products, scalable web experiences, and technology that solves real problems.
          </p>
          <p className="mt-3 text-zinc-500 text-sm leading-relaxed">
            Currently building Binary Battalion and RankBridge AI, exploring the intersection of web development, AI, and cloud technology.
          </p>
        </div>
        
        <Link href="/projects" className="mt-8 md:mt-0 flex items-center gap-4 group cursor-pointer">
          <span className="text-sm font-bold uppercase tracking-widest text-white group-hover:text-[#7000ff] transition-colors">
            View Case Studies
          </span>
          <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
            →
          </div>
        </Link>
      </div>
    </main>
  );
}
