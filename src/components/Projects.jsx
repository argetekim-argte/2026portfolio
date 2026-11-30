// Each project lists the problem it solves, its tech stack, my role, and proof links.
const projects = [
  {
    title: "Furventory",
    tag: "Inventory System",
    problem:
      "Small pet-supply stores often track stock by hand, so they miss when items run low or run out. Furventory keeps every product in one place and flags low and out-of-stock items automatically.",
    features: [
      "Login screen and dashboard with live stock totals",
      "Searchable, filterable product list with add, edit, and delete",
      "Reports for low stock and stock value per category",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    role: "Front-End Developer — built all pages and the shared data logic from a Figma wireframe.",
    demoUrl: "https://argetekim-argte.github.io/furventory/",
    githubUrl: "https://github.com/argetekim-argte/furventory",
  },
  {
    title: "Student Information System",
    tag: "Information System",
    problem:
      "Schools that keep student records in scattered files make them slow to search and easy to lose. This system stores records in one table and can import and export them as XML.",
    features: [
      "Dashboard showing the most recently added students",
      "Add, search, and remove student records",
      "Load records from XML and download them as students.xml",
    ],
    stack: ["HTML", "CSS", "JavaScript", "XML"],
    role: "Front-End Developer — designed the layout and wrote the JavaScript for the records, search, and XML features.",
    demoUrl: "https://argetekim-argte.github.io/Student-Information-system/",
    githubUrl: "https://github.com/argetekim-argte/Student-Information-system",
  },
  {
    title: "Developer's Portfolio",
    tag: "Portfolio Website",
    problem:
      "A student without an online presence has no easy way to show recruiters their skills and work. This site puts my profile, experience, projects, and contact details on one page.",
    features: [
      "About, Work Experience, Projects, Resume, and Contact sections",
      "Responsive layout styled with custom CSS",
    ],
    stack: ["HTML", "CSS"],
    role: "Front-End Developer — designed and coded the full page.",
    demoUrl: "https://argetekim-argte.github.io/Developer-s-Portfolio/",
    githubUrl: "https://github.com/argetekim-argte/Developer-s-Portfolio",
  },
  {
    title: "Website Prototyping",
    tag: "UI/UX Design",
    problem:
      "Coding a website before planning its layout leads to confusing navigation and repeated rework. This prototype maps out the pages, layout, and user flow first, so the design can be tested before development.",
    features: [
      "Low-fidelity wireframes for the page layout",
      "Clickable prototype that shows the user flow between pages",
    ],
    stack: ["Figma"],
    role: "UI/UX Designer — created the wireframes and the interactive prototype.",
    figmaUrl:
      "https://www.figma.com/design/sM1xEybKN0CLfIkSl55p8M/Laboratory-Activity--1-%E2%80%93-Website-Prototyping?node-id=0-1&t=ut8oOaEmXA0xQAGr-1",
  },
];

const linkClass =
  "inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#D9A5B3] text-[#D9A5B3] text-sm font-semibold hover:bg-[#D9A5B3] hover:text-[#2C4A3B] transition-colors";

function ExternalIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function ProjectLink({ href, label, icon }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {label}
      {icon}
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-10 pt-20 pb-48 bg-[#2C4A3B] scroll-mt-10">
      <div className="max-w-6xl mx-auto flex flex-col w-full">
        <div className="w-full mb-16 flex flex-col items-center">
          <p className="uppercase tracking-widest text-[#F3EEE4] font-semibold mb-1">My Work</p>
          <h2 className="text-4xl text-[#D9A5B3]">Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {projects.map((project) => (
            <article
              key={project.title}
              className="p-6 md:p-8 rounded-2xl border-2 border-[#D9A5B3] bg-white/10 flex flex-col h-full"
            >
              <span className="inline-block px-3 py-1 mb-3 rounded-full bg-[#D9A5B3] text-[#2C4A3B] text-xs font-semibold self-start">
                {project.tag}
              </span>

              <h3 className="text-2xl text-white mb-4">{project.title}</h3>

              <dl className="space-y-4 text-sm text-[#E5D9C5] flex-1">
                <div>
                  <dt className="uppercase tracking-widest text-xs font-semibold text-[#D9A5B3] mb-1">Problem</dt>
                  <dd className="leading-relaxed">{project.problem}</dd>
                </div>

                <div>
                  <dt className="uppercase tracking-widest text-xs font-semibold text-[#D9A5B3] mb-1">Key Features</dt>
                  <dd>
                    <ul className="list-disc pl-5 space-y-1">
                      {project.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </dd>
                </div>

                <div>
                  <dt className="uppercase tracking-widest text-xs font-semibold text-[#D9A5B3] mb-2">Tech Stack</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <li key={t} className="px-3 py-1 rounded-full border border-[#E5D9C5]/60 text-xs font-semibold">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>

                <div>
                  <dt className="uppercase tracking-widest text-xs font-semibold text-[#D9A5B3] mb-1">My Role</dt>
                  <dd className="leading-relaxed">{project.role}</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.demoUrl && <ProjectLink href={project.demoUrl} label="Live Demo" icon={<ExternalIcon />} />}
                {project.githubUrl && <ProjectLink href={project.githubUrl} label="View Code" icon={<ArrowIcon />} />}
                {project.figmaUrl && <ProjectLink href={project.figmaUrl} label="View in Figma" icon={<ExternalIcon />} />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
