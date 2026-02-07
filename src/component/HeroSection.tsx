export default function HeroSection() {
  return (
    <section className="w-full" data-aos="fade-up"
     data-aos-duration="3000">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
        
        {/* LEFT CONTENT */}
        <div className="bg-[var(--primary)] flex items-center">
          {/* <div className="pl-20 py-16 max-w-2xl">
            <h1 className="text-white text-3xl lg:text-5xl font-semibold  mb-8">
            Emphasizing the Significance 
              <br />
              of Strategy and Planning in Our Services
            </h1>
          </div> */}
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-full">
          <img
            src="https://images.unsplash.com/photo-1581089786257-d34fe7d9bff6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" // apni image path yaha lagayein
            alt="Business Team"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
