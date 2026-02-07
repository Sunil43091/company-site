import { Expand, GlobeLock } from "lucide-react";

export default function Facilities() {
  return (
    <>
      <section
        className="relative md:py-24 pt-10 pb-10 bg-white overflow-hidden"
        data-aos="fade-up"
        data-aos-duration="3000"
      >
        {/* curved background */}
        <div className="absolute left-0 top-0 h-full w-1/2 bg-gray-50 rounded-tr-[300px]" />
        <div className="relative max-w-8xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="xl:pl-80">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              Elevating Excellence in Every Project
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Explore a showcase of our featured work, where innovation meets
              implementation. From cutting-edge designs to flawless coding, each
              project exemplifies our commitment to delivering solutions that
              transcend expectations. Experience the synergy of creativity and
              precision in these standout accomplishments.
            </p>
            {/* FEATURES */}
            <div className="mt-8 flex md:gap-10 gap-1">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center text-teal-600">
                  <GlobeLock size={20} className="text-white" />
                </div>
                <span className="font-semibold text-gray-800">
                  Flexible Private Office
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center text-teal-600">
                  <Expand size={20} className="text-white" />
                </div>
                <span className="font-semibold text-gray-800">
                  Fully Custom Space
                </span>
              </div>
            </div>

            <button className="mt-10 bg-[var(--primary)] hover:bg-teal-700 text-white px-6 py-3 rounded-md inline-flex items-center gap-2">
              Learn More →
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img src="/image1-home1.png" alt="" className="rounded-2xl" />
          </div>
        </div>
      </section>
    </>
  );
}
