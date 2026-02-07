export default function ImpactSection() {
  return (
    <section className="relative bg-[#1e1b3a] text-white py-24 overflow-hidden">
      {/* dotted decorations (optional placeholders) */}
      <div className="absolute left-0 top-0 w-72 h-72 opacity-30 bg-[radial-gradient(circle,_#5ee7ff_1px,_transparent_1px)] bg-[length:10px_10px]" />
      <div className="absolute right-0 bottom-0 w-72 h-72 opacity-30 bg-[radial-gradient(circle,_#7b7cff_1px,_transparent_1px)] bg-[length:10px_10px]" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT IMAGE */}
        <div className="relative">
          {/* gradient block behind image */}
          <div className="absolute -left-6 -top-6 w-[420px] h-[320px] bg-gradient-to-r from-cyan-400 to-indigo-500" />
          <img
            data-aos="fade-down"
            data-aos-easing="linear"
            data-aos-duration="1500"
            src="/image1-about.png"
            alt=""
            className="relative z-10 w-full h-full object-cover shadow-2xl"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-8"
            data-aos="fade-left"
          >
            About Us
          </h2>

          {/* icons row */}
          <div className="flex gap-4 mb-8 text-white">
            {["PHP", "Node", "JS", "CSS"].map((item, i) => (
              <div
                key={i}
                className="w-20 h-20 border border-indigo-400/40 flex items-center  justify-center text-indigo-300 text-lg"
                data-aos="flip-left"
                data-aos-delay={i * 100}
              >
                {item}
              </div>
            ))}
          </div>

          <h3 className="text-xl font-semibold mb-4" data-aos="fade-left">
            PHP Website Development Services
          </h3>

          <p
            className="text-slate-300 leading-relaxed max-w-xl"
            data-aos="fade-left"
            data-aos-delay="100"
          >
            We boast a proficient team skilled in both design and development,
            diligently attending to every task entrusted to them. Through our
            expertise and efficient work ethic, we're swiftly emerging as a
            leading company in North India. Client satisfaction reigns as our
            foremost priority, and we consistently strive to exceed their
            expectations.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 mt-6 text-white font-semibold hover:gap-3 transition-all"
          >
            Learn More →
          </a>
        </div>
      </div>
    </section>
  );
}
