import profile2 from "../assets/pfp_2.jpg";
function Skills() {
  // Grouped for the "Technical Skills" requirement
  const skillGroups = [
    { group: "Design", items: ["Figma", "Canva", "Adobe Creative Suite", "Wireframing & Prototyping"] },
    { group: "Languages", items: ["HTML/CSS", "JavaScript", "Python", "Java", "SQL"] },
    { group: "Frameworks & Libraries", items: ["React", "Tailwind CSS"] },
    { group: "Databases", items: ["MySQL"] },
    { group: "Tools & Deployment", items: ["Git", "GitHub", "GitHub Pages", "VS Code"] },
  ];

  const marqueeItems = Array.from({ length: 12 });

  return (

    <section
  id="skills" className="bg-[#F3EEE4]  scroll-mt-21">

      {/* Top Banner */}
      <div className="flex overflow-hidden border-y-2 border-[#2C4A3B] py-2 text-xs tracking-widest font-semibold text-[#2C4A3B]">
        {marqueeItems.map((_, i) => (
          <span key={i} className="px-7 whitespace-nowrap">
            ALEA KIM  ✦
          </span>
        ))}
      </div>

      {/* Main Section */}
      <div className="border-x-2 border-[#2C4A3B]">

        <div className="relative max-w-6xl mx-auto">

          {/* Top Connected Stripes */}
          <div className="absolute top-0 left-4 md:left-[18%] flex h-12 md:h-20">
  <div className="w-3 md:w-5 bg-[#2C4A3B]"></div>
  <div className="w-1 md:w-2"></div>
  <div className="w-1 md:w-2 bg-[#2C4A3B]"></div>
</div>

          {/* Bottom Connected Stripes */}
          <div className="absolute bottom-0 left-4 md:left-[18%] flex h-12 md:h-20">
  <div className="w-3 md:w-5 bg-[#2C4A3B]"></div>
  <div className="w-1 md:w-2"></div>
  <div className="w-1 md:w-2 bg-[#2C4A3B]"></div>
</div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 px-6 md:px-12 py-12">

            {/* Left */}
            <div className="flex flex-col">

              <h2 className="mt-16 text-5xl leading-none text-[#2C4A3B]">
                What I Work
                <br />
                With
              </h2>

              <p className="mt-8 text-[#2B2B2B]/70 text-sm leading-relaxed max-w-sm">
                A quick look at the languages, frameworks, and tools I've learned
                through coursework and school projects.
              </p>

              <div className="max-w-md mt-10 mb-8 md:mb-20 space-y-5">
                {skillGroups.map(({ group, items }) => (
                  <div key={group}>
                    <h3 className="text-sm uppercase tracking-widest font-semibold text-[#9A4B61] mb-2">
                      {group}
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <li
                          key={skill}
                          className="px-4 py-1.5 border-2 border-[#2C4A3B] rounded-full text-[#2C4A3B] text-sm"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

            </div>

            {/* Right */}
           <div className="flex justify-center items-center mb-16 md:mb-0">

              <div className="bg-[#355444] p-4 rounded-md border-[8px] border-[#2C4A3B]">

                <div className="w-52 h-64 md:w-64 md:h-80 overflow-hidden">
  <img
    src={profile2}
    alt="Alea Kim Tipay"
    className="w-full h-full object-cover"
  />
</div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Banner */}
      <div className="flex overflow-hidden border-y-2 border-[#2C4A3B] py-2 text-xs tracking-widest font-semibold text-[#2C4A3B]">
        {marqueeItems.map((_, i) => (
          <span key={i} className="px-7 whitespace-nowrap">
            ALEA KIM  ✦
          </span>
        ))}
      </div>

    </section>
  );
}

export default Skills;