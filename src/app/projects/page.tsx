import Link from "next/link";

const projects = [
  {
    title: "Binary Battalion",
    category: "Web · Cloud · Cybersecurity",
    number: "01",
    description: "A technology company building digital experiences and practical technology services.",
    href: "https://binarybattalion.vercel.app/",
    linkLabel: "Visit website",
  },
  {
    title: "RankBridge AI",
    category: "SEO · AEO · AI",
    number: "02",
    description: "An open-source project focused on helping websites improve visibility across search engines and AI assistants.",
    href: "https://github.com/harshgambit/rankbridge-ai",
    linkLabel: "View repository",
  },
  {
    title: "Metal India",
    category: "Corporate website",
    number: "03",
    description: "A website project for an industrial metals business.",
    href: "https://github.com/harshgambit/metalindia",
    linkLabel: "View repository",
  },
  {
    title: "Astha Narwariya",
    category: "Artist portfolio",
    number: "04",
    description: "A portfolio website showcasing an artist's work and visual identity.",
    href: "https://asthanarvariya.vercel.app/",
    linkLabel: "Visit website",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40 lg:px-24">
      <div className="mb-14 flex flex-col gap-5 sm:mb-20 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-[12vw] font-black uppercase leading-[0.85] text-white sm:text-[9vw] lg:text-[8vw]">
          Selected<br />Works
        </h1>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 sm:mb-2 sm:text-xs">
          Independent & client projects
        </span>
      </div>

      <div className="flex flex-col">
        {projects.map((project) => (
          <Link
            href={project.href}
            key={project.number}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} — ${project.linkLabel}`}
            className="group border-t border-gray-800 py-8 transition-colors duration-500 hover:bg-white/[0.03] sm:py-12"
          >
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-3 px-1 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-6 sm:px-4">
              <span className="pt-1 font-mono text-xs text-[#7000ff] sm:text-sm">
                /{project.number}
              </span>
              <div className="min-w-0">
                <h2 className="break-words text-3xl font-black uppercase leading-[0.95] text-gray-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white sm:text-5xl md:text-6xl lg:text-7xl">
                  {project.title}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-500 sm:text-base">
                  {project.description}
                </p>
              </div>
              <div className="col-start-2 flex flex-wrap items-center justify-between gap-3 sm:col-start-auto sm:flex-col sm:items-end sm:justify-center">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 transition-colors group-hover:text-[#7000ff] sm:text-xs">
                  {project.category}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 sm:text-xs">
                  {project.linkLabel} ↗
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
