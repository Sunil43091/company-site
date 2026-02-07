export default function Hero() {
  return (
    <section
      className="relative section md:min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1435575653489-b0873ec954e2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
        borderRadius: "0 0 100px 0px",
      }}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60"
        style={{ borderRadius: "0 0 100px 0px" }}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          {/* 👆 pt-36 = header ke niche spacing */}
          <div className="flex flex-col justify-center items-start h-screen max-w-3xl">
            {/* Hero Heading */}
            <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight md:leading-[1.5]"  data-aos="fade-right" data-aos-duration="1000">
              Leveraging Excellence <br />
              To Elevate Your Business
            </h1>

            {/* Hero Paragraph */}
            <p className="mt-6 text-white text-lg"  data-aos="fade-right" data-aos-duration="1200">
              Discover a workspace designed to inspire focus, collaboration, and
              creativity. Our modern co-working environment offers flexible
              plans and high-speed connectivity.
            </p>

            {/* Hero Button */}
            <button className="bg-[var(--primary)] hover:bg-[var(--primary)] text-white px-6 py-3 rounded-md mt-10 transition">
              Learn More →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
