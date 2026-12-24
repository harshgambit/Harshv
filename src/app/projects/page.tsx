import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Binary Battalion",
    category: "Technology company · Web / Cloud / Cybersecurity",
    description: "A technology venture focused on building digital experiences and solutions across web development, cloud and cybersecurity.",
    href: "https://binarybattalion.vercel.app/",
    action: "Visit website",
    tone: "from-[#dceee5] to-[#eef4ed]",
  },
  {
    number: "02",
    title: "RankBridge AI",
    category: "Open-source · SEO / AEO",
    description: "A project exploring how websites can improve discoverability across traditional search engines and AI-powered answer platforms.",
    href: "https://github.com/harshgambit/rankbridge-ai",
    action: "View repository",
    tone: "from-[#e8e2f5] to-[#f2eef8]",
  },
  {
    number: "03",
    title: "Metal India",
    category: "Business website",
    description: "A web presence for Metal India, built to present the business and its products through a clear digital experience.",
    href: "https://metal-india.com/",
    action: "Visit website",
    tone: "from-[#f1e8d8] to-[#f7f2e9]",
  },
  {
    number: "04",
    title: "Astha Narwariya",
    category: "Artist portfolio",
    description: "A portfolio website presenting an artist’s work through a visual-first, image-led experience.",
    href: "https://asthanarwariya.vercel.app/",
    action: "Visit website",
    tone: "from-[#e3eaf3] to-[#f0f3f7]",
  },
];

export default function Projects() {
  return (
    <main className="aurora-bg min-h-screen px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-6">Selected work · Projects</p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="display-heading text-6xl font-semibold sm:text-8xl">Made with<br /><span className="text-[#6f9c8b]">purpose.</span></h1>
          <p className="max-w-sm pb-2 text-base leading-7 text-[#74817b]">A selection of products, experiments and websites connected to my work. Each link opens the live site or source repository.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.number} className="group overflow-hidden rounded-3xl border border-white/80 bg-white/65 shadow-[0_16px_55px_rgba(43,68,57,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_65px_rgba(43,68,57,.11)]">
              <div className={`relative flex min-h-44 items-end justify-between overflow-hidden bg-gradient-to-br p-7 ${project.tone}`}>
                <span className="text-6xl font-semibold tracking-[-.08em] text-[#28483c]/15">{project.number}</span>
                <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/70 transition duration-700 group-hover:scale-110" />
                <div className="absolute -right-1 top-8 h-32 w-32 rounded-full border border-white/60" />
                <span className="relative rounded-full border border-white/80 bg-white/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.14em] text-[#587267]">{project.category}</span>
              </div>
              <div className="p-7">
                <h2 className="text-2xl font-semibold tracking-tight text-[#243e34]">{project.title}</h2>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-7 text-[#74817b]">{project.description}</p>
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#477c69] transition group-hover:gap-3">
                  {project.action} <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-xs text-[#87928c]"><ExternalLink size={13} /> Project links open in a new tab.</p>
      </div>
    </main>
  );
}
