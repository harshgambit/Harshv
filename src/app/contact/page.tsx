import { ArrowUpRight, Mail } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/harshgambit" },
  { label: "Chess.com", href: "https://www.chess.com/member/Colharshvardhan" },
  { label: "Lichess", href: "https://lichess.org/@/Ltharsh" },
];

export default function Contact() {
  return (
    <main className="aurora-bg relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-36 sm:px-8 sm:pt-40">
      <div className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#c9bdec]/40 blur-3xl" />
      <div className="relative mx-auto w-full max-w-6xl">
        <p className="eyebrow mb-7">Have something in mind?</p>
        <h1 className="display-heading max-w-5xl text-6xl font-semibold sm:text-8xl lg:text-[7.5rem]">Let’s make<br /><span className="text-[#6f9c8b]">it happen.</span></h1>
        <p className="mt-8 max-w-xl text-lg leading-8 text-[#74817b]">For collaborations, projects, ideas or just a good conversation about technology, feel free to reach out.</p>
        <a href="mailto:erharshvardhan.chess@gmail.com" className="mt-10 inline-flex max-w-full items-center gap-3 rounded-full bg-[#203d34] px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-[#203d34]/10 transition hover:-translate-y-1 hover:bg-[#315e50] sm:px-7 sm:text-base">
          <Mail size={18} /> <span className="break-all">erharshvardhan.chess@gmail.com</span> <ArrowUpRight size={17} />
        </a>
        <div className="mt-20 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#b9c9c1]/70 pt-7">
          {socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-[#6e8077] transition hover:text-[#203d34]">{social.label}<ArrowUpRight size={13} /></a>)}
        </div>
      </div>
    </main>
  );
}
