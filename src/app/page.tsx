import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";

const highlights = [
  { label: "Focus", value: "Product & engineering" },
  { label: "Exploring", value: "AI · Cloud · Security" },
  { label: "Based in", value: "India · Working globally" },
];

export default function Home() {
  return (
    <main className="aurora-bg relative min-h-screen overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pt-40">
      <div className="soft-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-32 top-28 h-[26rem] w-[26rem] rounded-full bg-[#c9bdec]/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 top-[38rem] h-[22rem] w-[22rem] rounded-full bg-[#b8dfcd]/50 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-10 bg-[#77a995]" />
          <p className="eyebrow">Independent builder · Founder mindset</p>
        </div>
        <div className="max-w-5xl">
          <p className="mb-4 text-lg font-medium text-[#63746d] sm:text-2xl">Hello, I’m Harshvardhan.</p>
          <h1 className="display-heading text-[17vw] font-semibold sm:text-[11vw] lg:text-[8.5rem]">
            I build<br />
            <span className="bg-gradient-to-r from-[#3d7968] via-[#779e91] to-[#9b8acb] bg-clip-text text-transparent">what’s next.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-[#64716d] sm:text-xl sm:leading-9">
            Founder and developer interested in turning ambitious ideas into useful digital products — from the web and AI to cloud infrastructure and cybersecurity.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/projects" className="inline-flex items-center gap-3 rounded-full bg-[#203d34] px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-[#203d34]/10 transition hover:-translate-y-1 hover:bg-[#315e50]">
            Explore selected work <ArrowUpRight size={16} />
          </Link>
          <Link href="/contact" className="inline-flex items-center gap-3 rounded-full border border-[#b7c9c0] bg-white/50 px-6 py-4 text-sm font-semibold text-[#30483f] transition hover:-translate-y-1 hover:bg-white">
            Start a conversation <ArrowDownRight size={16} />
          </Link>
        </div>
        <div className="mt-20 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="glass rounded-2xl p-5">
              <p className="eyebrow">{item.label}</p>
              <p className="mt-3 text-base font-semibold text-[#2b4239]">{item.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 flex items-center justify-between border-t border-[#b9c9c1]/70 pt-6">
          <p className="eyebrow flex items-center gap-2"><Sparkles size={13} /> Curiosity into capability</p>
          <p className="text-xs text-[#8a9690]">Scroll to explore</p>
        </div>
      </div>
    </main>
  );
}
