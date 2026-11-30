import StripeBand from "./StripeBand";

const base = import.meta.env.BASE_URL;

const education = [
  {
    level: "Tertiary",
    school: "Cavite State University – Bacoor City Campus",
    detail: "BS Information Technology",
    years: "2024 – Present",
  },
  {
    level: "Senior High School",
    school: "Five Star Standard College",
    detail: "Bacoor, Cavite",
    years: "2022 – 2024",
  },
  {
    level: "Junior High School",
    school: "Bacoor National High School – Tabing Dagat",
    detail: "Bacoor, Cavite",
    years: "2017 – 2022",
  },
];

const experience = [
  {
    role: "Freelance Graphic Designer",
    place: "Online / Remote",
    years: "2025 – Present",
    points: [
      "Designed branding assets, social media content, and print materials for clients.",
      "Used Adobe Creative Suite and Canva to deliver high-quality visuals.",
      "Managed client communication, revisions, and deadlines independently.",
    ],
  },
  {
    role: "Digital Product Seller",
    place: "Online / Remote",
    years: "2024 – 2025",
    points: [
      "Created and sold digital products such as planners, templates, and invitations.",
      "Ran an online store on Raket.ph, promoted through social media.",
    ],
  },
  {
    role: "Nanny",
    place: "Avida Towers Prime Taft",
    years: "2023 – 2024",
    points: [
      "Planned educational, engaging activities for children.",
      "Kept a safe environment and consistent daily routines.",
      "Communicated with parents about the children's development and needs.",
    ],
  },
];

const skills = [
  "Visual Communication",
  "Adobe Creative Suite",
  "Creativity and Originality",
  "Client Communication",
  "Time Management & Organization",
];

const coursework = [
  "Systems Analysis and Design",
  "System Integration and Architecture",
  "Web Development",
  "Database Management",
  "Probability and Statistics",
];

const languages = ["English (Fluent)", "Filipino (Fluent)", "Spanish (Basic)"];

const achievements = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy · DICT-ITU DTC Initiative",
    type: "Course Completion",
    date: "October 21, 2026",
    image: base + "certificates/cisco-intro-cybersecurity.jpg",
  },
  {
    title: "Connected but Protected: Cybersecurity and Digital Security in the Internet of Things",
    issuer: "Ethel Programming Computer Programming Services",
    type: "Webinar · 2 hours",
    date: "September 26, 2026",
    image: base + "certificates/ethel-connected-but-protected.jpg",
  },
  {
    title: "Cybersecurity Essentials: Protect Your Data. Secure Your Business.",
    issuer: "MV Consultancy",
    type: "Webinar · 1 hour",
    date: "September 20, 2026",
    image: base + "certificates/mv-cybersecurity-essentials.jpg",
  },
  {
    title: "AWS AI Practitioner Challenge",
    issuer: "Udacity",
    type: "Verified Course Completion",
    date: "April 27, 2026",
    image: base + "certificates/udacity-aws-ai-practitioner.jpg",
    verifyUrl: "https://www.udacity.com/certificate/e/409a1ed6-2f77-11f1-92d4-a7679ade830d",
  },
];

function SectionTitle({ eyebrow, title, light = false }) {
  return (
    <div className="mb-10 text-center">
      <p
        className={`uppercase tracking-widest font-semibold mb-1 ${
          light ? "text-[#F3EEE4]" : "text-[#9A4B61]"
        }`}
      >
        {eyebrow}
      </p>
      <h2 className={`text-4xl ${light ? "text-[#D9A5B3]" : "text-[#2C4A3B]"}`}>
        {title}
      </h2>
    </div>
  );
}

function Resume() {
  return (
    <main>
      {/* CV */}
      <section id="resume" className="bg-[#F3EEE4] scroll-mt-24">
        <StripeBand colors={["#D9A5B3", "#2C4A3B"]} height="h-6" />

        <div className="max-w-5xl mx-auto px-6 md:px-10 py-16">
          <a
            href="#about"
            className="inline-block mb-8 text-sm font-semibold text-[#2C4A3B] hover:text-[#D9A5B3] transition"
          >
            ← Back to home
          </a>

          <SectionTitle eyebrow="Curriculum Vitae" title="Resume" />

          <div className="border-2 border-[#2C4A3B] bg-white/60 p-6 md:p-10">
            {/* Top */}
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8 border-b-2 border-[#2C4A3B]/20">
              <div>
                <h3 className="text-3xl text-[#2C4A3B]">Alea Kim Tipay</h3>
                <p className="uppercase tracking-[0.2em] text-sm font-semibold text-[#9A4B61] mt-1">
                  BSIT Student · Aspiring UI/UX Designer
                </p>
                <p className="mt-4 max-w-xl leading-relaxed">
                  A creative graphic designer with experience in branding,
                  digital design, and visual communication, currently studying
                  Information Technology.
                </p>
              </div>
              <a
                href={base + "Tipay_Resume.pdf"}
                download
                className="self-start md:self-auto inline-block px-6 py-3 rounded-full bg-[#2C4A3B] text-[#F3EEE4] font-semibold hover:bg-[#D9A5B3] hover:text-[#2C4A3B] transition whitespace-nowrap"
              >
                Download CV (PDF)
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-10 pt-8">
              {/* Left column */}
              <div className="space-y-8">
                <div>
                  <h4 className="text-xl text-[#2C4A3B] mb-4">Education</h4>
                  <ul className="space-y-4">
                    {education.map((e) => (
                      <li key={e.school}>
                        <p className="text-xs uppercase tracking-widest font-semibold text-[#9A4B61]">
                          {e.level}
                        </p>
                        <p className="font-semibold text-[#2C4A3B]">{e.school}</p>
                        <p className="text-sm">{e.detail}</p>
                        <p className="text-sm text-[#2B2B2B]/70">{e.years}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl text-[#2C4A3B] mb-4">Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span
                        key={s}
                        className="px-3 py-1 rounded-full border-2 border-[#2C4A3B] text-sm font-semibold text-[#2C4A3B]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xl text-[#2C4A3B] mb-4">Relevant Coursework</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    {coursework.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl text-[#2C4A3B] mb-4">Languages</h4>
                  <ul className="space-y-1">
                    {languages.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right column */}
              <div className="md:col-span-2">
                <h4 className="text-xl text-[#2C4A3B] mb-4">Work Experience</h4>
                <ol className="border-l-2 border-[#2C4A3B] space-y-8">
                  {experience.map((job) => (
                    <li key={job.role} className="relative pl-6">
                      <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#D9A5B3] border-2 border-[#2C4A3B]" />
                      <div className="flex flex-wrap justify-between gap-x-4">
                        <p className="font-semibold text-[#2C4A3B]">{job.role}</p>
                        <p className="text-sm text-[#2B2B2B]/70">{job.years}</p>
                      </div>
                      <p className="text-sm text-[#9A4B61] font-semibold mb-2">
                        {job.place}
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed">
                        {job.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>

                <p className="mt-10 text-sm text-[#2B2B2B]/70">
                  References available upon request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="bg-[#2C4A3B] scroll-mt-20 px-6 md:px-10 pt-20 pb-24">
        <div className="max-w-6xl mx-auto">
          <SectionTitle eyebrow="Certificates" title="Achievements" light />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((a) => (
              <article
                key={a.title}
                className="rounded-2xl border-2 border-[#D9A5B3] bg-white/10 overflow-hidden flex flex-col"
              >
                <a
                  href={a.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white aspect-[3/2] overflow-hidden"
                  aria-label={`View certificate: ${a.title}`}
                >
                  <img
                    src={a.image}
                    alt={`Certificate for ${a.title}`}
                    loading="lazy"
                    className="w-full h-full object-contain hover:scale-105 transition-transform"
                  />
                </a>
                <div className="p-6 flex flex-col flex-1">
                  <span className="inline-block px-3 py-1 mb-3 rounded-full bg-[#D9A5B3] text-[#2C4A3B] text-xs font-semibold self-start">
                    {a.type}
                  </span>
                  <h3 className="text-lg text-white mb-2 leading-snug">{a.title}</h3>
                  <p className="text-[#E5D9C5] text-sm flex-1">{a.issuer}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                    <p className="text-[#D9A5B3] text-sm font-semibold">{a.date}</p>
                    {a.verifyUrl && (
                      <a
                        href={a.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#F3EEE4] underline hover:text-[#D9A5B3] transition"
                      >
                        Verify
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Resume;
