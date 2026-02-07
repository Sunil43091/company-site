import ServicesSection from "../component/ServicesSection";
export default function About() {
  return (
    <>
     <section  className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat py-20">
        <div className="absolute inset-0 bg-black/60"  />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
          <h2 className="text-4xl font-bold text-white">About Us</h2>
        </div>
      </section>
       <section className="bg-[#14b8a640] py-20">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Left Content */}
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            ABOUT <span className="text-[var(--primary)]">US</span>
          </h2>
          <p className="text-gray-600 mb-6">
            We boast a proficient team skilled in both design and development,
            diligently attending to every task entrusted to them. Through our
            expertise and efficient work ethic, we're swiftly emerging as a
            leading company in North India. Client satisfaction reigns as our
            foremost priority, and we consistently strive to exceed their
            expectations.
          </p>
          <button className="bg-white text-[var(--primary)] font-semibold py-2 px-6 rounded shadow hover:bg-blue-50 transition">
            Read More
          </button>
        </div>

        {/* Right Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/hero-2.png" // replace with your actual image path
            alt="About Us Illustration"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
    <ServicesSection/>
      </>
  );
}
