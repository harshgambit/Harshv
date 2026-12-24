import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#050505] px-6 pb-16 pt-32 lg:px-24">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full bg-[#7000ff] opacity-[.13] blur-[150px]" />
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[.3em] text-zinc-500 sm:text-xs">India · Available globally</p>
          <p className="font-mono text-[10px] uppercase tracking-[.3em] text-zinc-500 sm:text-xs">Founder · Developer</p>
        </div>
        <h1 className="text-editorial relative z-10 text-[17vw] sm:text-[13vw]">
          <span className="block text-zinc-800 transition-colors duration-700 hover:text-white">CODE.</span>
          <span className="ml-[8vw] block text-[#a78bfa] transition-transform duration-500 hover:translate-x-3">LOGIC.</span>
          <span className="block text-right text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,.28)" }}>CHESS.</span>
        </h1>
        <div className="mt-12 flex flex-col items-start justify-between gap-8 border-t border-white/10 pt-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-lg font-light leading-relaxed text-zinc-400 sm:text-xl">
              Harshvardhan Verma — founder and developer building practical digital products across web, AI, cloud and cybersecurity.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[.18em] text-zinc-600">Turning ideas into technology.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="inline-flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:text-[#a78bfa]">
              View selected work <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-all hover:border-[#a78bfa] hover:bg-[#7000ff]">↗</span>
            </Link>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-zinc-300 transition hover:border-[#a78bfa] hover:text-white">
              Contact
            </Link>
          </div>
        </div>
        <div className="mt-14 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
          {[
            ["FOCUS", "Product & engineering"],
            ["EXPLORING", "AI · Cloud · Security"],
            ["CURRENT WORK", "Binary Battalion · RankBridge AI"],
          ].map(([label, value]) => (
            <div key={label} className="py-2">
              <p className="font-mono text-[10px] tracking-[.2em] text-[#a78bfa]">{label}</p>
              <p className="mt-2 text-sm text-zinc-400">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
