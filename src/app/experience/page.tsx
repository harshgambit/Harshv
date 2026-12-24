const experiences = [
  {
    role: "Web Developer Intern",
    company: "Coddies Sait",
    period: "Feb 2024",
    desc: "Fixed critical MongoDB bottlenecks, built logic-driven attendance systems, and deployed dynamic admin dashboards.",
    tech: ["MongoDB", "React", "Netlify"]
  }
];

export default function Experience() {
  return (
    <main className="aurora-bg min-h-screen px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow mb-6">Professional journey</p>
        <h1 className="display-heading mb-14 text-6xl font-semibold sm:text-8xl">Experience<span className="text-[#a78bfa]">.</span></h1>
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <article key={exp.company + exp.period} className="grid gap-6 border-t border-[#3a2c50] pt-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <span className="text-4xl font-light text-[#a1a1aa]">0{i + 1}</span>
              </div>
              <div className="md:col-span-6">
                <h2 className="text-3xl font-semibold text-[#f4f4f5]">{exp.role}</h2>
                <p className="mb-5 mt-2 text-lg text-[#a1a1aa]">{exp.company} — {exp.period}</p>
                <p className="max-w-xl leading-8 text-[#a1a1aa]">{exp.desc}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {exp.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-[#3a2c50] bg-white/60 px-3 py-2 text-xs font-mono uppercase text-[#a1a1aa]">{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
