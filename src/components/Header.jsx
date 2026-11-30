import { useState } from "react"

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { href: "#about", label: "HOME" },
    { href: "#skills", label: "SKILLS" },
    { href: "#projects", label: "PROJECTS" },
    { href: "#resume", label: "RESUME" },
    { href: "#contact", label: "CONTACT" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#F3EEE4] border-b-2 border-[#2C4A3B]">
      <div className="flex justify-between items-center px-10 py-6">
        <h2 className="text-2xl text-[#2C4A3B]">AKT</h2>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-3 font-semibold">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full text-[#2C4A3B] hover:bg-[#D9A5B3] transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-[#2C4A3B] transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#2C4A3B] transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#2C4A3B] transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile nav dropdown */}
      <nav
        className={`md:hidden flex flex-col overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="px-10 py-3 font-semibold text-[#2C4A3B] border-t border-[#2C4A3B]/15 hover:bg-[#D9A5B3] transition"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Header