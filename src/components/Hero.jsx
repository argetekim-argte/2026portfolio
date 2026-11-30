import profile from "../assets/pfp.jpg";
import StripeBand from "./StripeBand";

const socials = [
  { label: "GitHub", href: "https://github.com/argetekim-argte" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alea-kim-tipay-5001a1453" },
];

function Hero() {
  return (
    <section
      id="about"
      className="bg-[#F3EEE4] min-h-screen flex flex-col justify-center scroll-mt-24"
    >
      <div className="relative flex-1 flex items-center px-6 py-16 pt-0">
        {/* Stripe Background */}
        <div className="absolute inset-0">
          <StripeBand colors={["#D9A5B3", "#2C4A3B"]} height="h-full" />
        </div>

        {/* Main Card */}
        <div className="relative mt-8 md:mt-1 max-w-5xl mx-auto mx-4 md:mx-auto bg-[#F3EEE4] border-2 border-[#2C4A3B] p-4 md:p-12 grid md:grid-cols-2 gap-6 md:gap-16 items-center">

          {/* Photo */}
          <div className="flex justify-center md:translate-x-20">
            <div className="w-44 md:w-52 p-2 pb-25 bg-white border-2 border-[#2C4A3B] shadow-md">
              <div className="w-full aspect-square overflow-hidden bg-[#2C4A3B]/10">
                <img
                  src={profile}
                  alt="Portrait of Alea Kim Tipay"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="relative md:-left-8 text-center md:text-left">
            <p className="uppercase tracking-[0.25em] text-[#9A4B61] font-semibold mb-4">
              Welcome to my portfolio
            </p>

            <h1 className="text-3xl md:text-5xl  text-[#2C4A3B] leading-tight mb-2">
              Hi, I'm Alea Kim Tipay
            </h1>

            <p className="text-lg md:text-xl font-semibold text-[#9A4B61] mb-5">
              Aspiring UI/UX Designer
            </p>

            <p className="text-base md:text-lg text-[#2B2B2B] leading-relaxed mb-8 max-w-md mx-auto md:mx-0">
              BS Information Technology student at Cavite State University —
              Bacoor City Campus. I design clean, user-friendly interfaces in
              Figma and build them with HTML, CSS, and JavaScript.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="#projects"
                className="inline-block px-8 py-4 rounded-full bg-[#2C4A3B] text-[#F3EEE4] font-semibold transition hover:bg-[#D9A5B3] hover:text-[#2C4A3B]"
              >
                View my work
              </a>
              <a
                href="#resume"
                className="inline-block px-8 py-4 rounded-full border-2 border-[#2C4A3B] text-[#2C4A3B] font-semibold transition hover:bg-[#D9A5B3]"
              >
                Resume
              </a>
            </div>

            <ul className="flex justify-center md:justify-start gap-5 mt-6 text-sm font-semibold">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2C4A3B] underline underline-offset-4 hover:text-[#D9A5B3] transition"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;