import { ArrowUpRight } from "lucide-react";

const profiles = [
  { name: "Chess.com", handle: "Colharshvardhan", href: "https://www.chess.com/member/Colharshvardhan", detail: "Games, matches and chess profile", accent: "bg-[#211832] text-[#a78bfa]" },
  { name: "Lichess", handle: "Ltharsh", href: "https://lichess.org/@/Ltharsh", detail: "Open chess platform profile", accent: "bg-[#18121f] text-[#c4b5fd]" },
];

export default function Chess() {
  return (
    <main className="aurora-bg min-h-screen px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-6">Beyond the screen</p>
        <h1 className="display-heading text-6xl font-semibold sm:text-8xl">Think a few<br /><span className="text-[#c4b5fd]">moves ahead.</span></h1>
        <div className="mt-10 max-w-2xl text-lg leading-8 text-[#a1a1aa]">
          Chess is a reminder to slow down, recognise patterns and think through consequences. Those habits carry into how I approach engineering and problem-solving.
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {profiles.map((profile) => (
            <a key={profile.name} href={profile.href} target="_blank" rel="noopener noreferrer" className="glass group rounded-3xl p-7 transition duration-300 hover:-translate-y-1 sm:p-9">
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[.15em] ${profile.accent}`}>{profile.name}</span>
                <ArrowUpRight className="text-[#a78bfa] transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
              <p className="mt-10 text-3xl font-semibold tracking-tight text-[#f4f4f5]">{profile.handle}</p>
              <p className="mt-2 text-sm text-[#a1a1aa]">{profile.detail}</p>
              <p className="mt-8 text-sm font-semibold text-[#a78bfa]">Open profile ↗</p>
            </a>
          ))}
        </div>
        <p className="mt-8 text-xs leading-6 text-[#8b8b98]">Profiles link directly to the platforms. Ratings are intentionally not displayed here rather than showing static or unverified numbers.</p>
      </div>
    </main>
  );
}
