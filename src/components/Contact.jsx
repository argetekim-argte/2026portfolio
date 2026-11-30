import StripeBand from "./StripeBand";

function Contact() {
  return (
    <section id="contact" className="bg-[#D9A5B3] text-center scroll-mt-1">
      {/* Cream stripe band */}
      <StripeBand colors={["#F3EEE4", "#D9A5B3"]} height="h-42" />

      <div className="px-10 py-20">
        <p className="uppercase tracking-widest text-[#2C4A3B] font-semibold mb-2">
          Get in touch
        </p>
        <h2 className="text-4xl text-[#2C4A3B] mb-6">Contact</h2>
        <p className="max-w-md mx-auto text-[#2C4A3B]/80 mb-10">
          Open to group projects, internships, and anything that involves
          solving a real problem with code.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:argetekim@gmail.com"
            className="px-6 py-3 rounded-full bg-[#2C4A3B] text-[#F3EEE4] font-semibold hover:bg-[#F3EEE4] hover:text-[#2C4A3B] transition"
          >
            argetekim@gmail.com
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact