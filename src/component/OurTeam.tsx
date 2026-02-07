import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const team = [
  {
    name: "Alexander Macdonald",
    role: "Investment Manager",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    linkedin: "#",
  },
  {
    name: "Frances Macdonald",
    role: "Investment Manager",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    linkedin: "#",
  },
  {
    name: "Shane Burns",
    role: "Chief Financial Officer",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    linkedin: "#",
  },
  {
    name: "Jarrod Brown",
    role: "Investment Advisor",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
    linkedin: "#",
  },
  {
    name: "Alexander Macdonald",
    role: "Investment Manager",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    linkedin: "#",
  },
  {
    name: "Frances Macdonald",
    role: "Investment Manager",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    linkedin: "#",
  },
  {
    name: "Shane Burns",
    role: "Chief Financial Officer",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
    linkedin: "#",
  },
  {
    name: "Jarrod Brown",
    role: "Investment Advisor",
    company: "MacDonald Capital",
    img: "https://randomuser.me/api/portraits/men/50.jpg",
    linkedin: "#",
  },
];

export default function OurTeam() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(4);

  // RESPONSIVE ITEMS COUNT
  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(4);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = team.length - perView;

  const prev = () => setIndex((prev) => Math.max(prev - 1, 0));
  const next = () => setIndex((prev) => Math.min(prev + 1, maxIndex));

  return (
    <section className="bg-[#f3f2f0] py-24 overflow-hidden" data-aos="fade-up"
     data-aos-duration="3000">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex items-center gap-6 mb-16">
          <h2 className="text-3xl font-serif text-[var(--primary)]">Our Team</h2>
          <div className="flex-1 h-px bg-[var(--primary)]" />
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Left */}
          <button
            onClick={prev}
            disabled={index === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white shadow rounded-full disabled:opacity-40"
          >
            <ChevronLeft />
          </button>

          {/* Track */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${(100 / perView) * index}%)`,
              }}
            >
              {team.map((m, i) => (
                <div
                  key={i}
                  className="w-full sm:w-1/2 lg:w-1/4 flex-shrink-0 px-6 text-center"
                >
                  <img
                    src={m.img}
                    alt={m.name}
                    className="mx-auto rounded-lg mb-6"
                  />

                  <h3 className="text-sm tracking-widest text-[var(--primary)] font-semibold uppercase">
                    {m.name}
                  </h3>

                  <p className="text-sm mt-2">{m.role}</p>
                  <p className="text-sm text-gray-600">{m.company}</p>

                  <a href={m.linkedin} className="inline-block mt-3">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/174/174857.png"
                      alt="LinkedIn"
                      className="w-5 h-5 mx-auto"
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <button
            onClick={next}
            disabled={index === maxIndex}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-white shadow rounded-full disabled:opacity-40"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
