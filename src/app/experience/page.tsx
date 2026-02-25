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
      <main className="min-h-screen pt-40 px-6 lg:px-24">
        <h1 className="text-[8vw] font-black uppercase mb-20 text-gray-800">Timeline</h1>
        
        <div className="space-y-32">
          {experiences.map((exp, i) => (
            <div key={i} className="group grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-gray-800 pt-12">
              <div className="md:col-span-3">
                <span className="text-4xl font-light text-gray-600 group-hover:text-[#7000ff] transition-colors">0{i + 1}</span>
              </div>
              <div className="md:col-span-6">
                <h3 className="text-4xl font-bold mb-2">{exp.role}</h3>
                <p className="text-xl text-gray-500 mb-6">{exp.company} — {exp.period}</p>
                <p className="text-gray-400 leading-relaxed max-w-xl">{exp.desc}</p>
              </div>
              <div className="md:col-span-3 text-right">
                <div className="flex flex-col gap-2 items-end">
                  {exp.tech.map(t => (
                    <span key={t} className="text-xs font-mono uppercase border border-gray-800 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    );
  }