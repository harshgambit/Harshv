import Link from "next/link";

const projects = [
  {
    title: "News Ride",
    cat: "API Integration",
    id: "01",
    link: "https://github.com/harshgambit"
  },
  {
    title: "Anon Blogger",
    cat: "MERN Stack",
    id: "02",
    link: "https://github.com/harshgambit"
  },
  {
    title: "Dev Media",
    cat: "UI Engineering",
    id: "03",
    link: "https://github.com/harshgambit"
  }
];

export default function Projects() {
  return (
    <main className="min-h-screen pt-40 px-6 lg:px-24">
      <div className="flex justify-between items-end mb-24">
        <h1 className="text-[8vw] leading-none font-black uppercase text-white">Selected<br/>Works</h1>
        <span className="text-xs font-mono text-gray-500 mb-4">( 2023 — 2025 )</span>
      </div>

      <div className="flex flex-col">
        {projects.map((p) => (
          <Link 
            href={p.link} 
            key={p.id}
            target="_blank"
            className="group relative border-t border-gray-800 py-16 hover:bg-white/5 transition-colors duration-500"
          >
            <div className="flex justify-between items-center px-4">
              <span className="text-sm font-mono text-[#7000ff]">/{p.id}</span>
              <h2 className="text-6xl md:text-8xl font-black uppercase text-gray-500 group-hover:text-white transition-colors duration-300 group-hover:translate-x-10 transform">
                {p.title}
              </h2>
              <span className="hidden md:block text-xs uppercase tracking-widest text-gray-500 group-hover:text-[#7000ff]">
                {p.cat}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}