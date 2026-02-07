
const services = [
  {
    title: "Innovation",
    active: false,
    icon: "/rocket.png",
    description:
      "We provide innovative and original creative ideas to bring your campaigns to life and ensure their success.",
  },
  {
    title: "Valued Team Work",
    active: false,
    icon: "/ingenuity.png",
    description:
      "Working collaboratively as a team, we ensure timely project completion while meeting the expectations of our clients.",
  },
  {
    title: "Client Satisfaction",
    active: false,
    icon: "/rating.png",
    description:
      "At Web Perfection Technology, our unwavering dedication lies in delivering flawless and high-quality web solutions to our valued clients.",
  },
  {
    title: "Our Happy Clients",
    active: false,
    icon: "/service.png",
    description:
      "Web Perfection Technology is the best Web Design and Development company that comes up with new ideas and strategies.",
  },
];


export default function InsuranceSolutions() {
  return (
    <section className="md:py-20  mt-9 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Our Values
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((item, index) => (
            <div
             data-aos="zoom-in"
              key={index}
              className={`relative card-service shadow-lg  transition
                ${
                  item.active
                    ? "bg-black text-white"
                    : "bg-white text-gray-900 hover:text-white"
                }
              `}
            >
              {/* Top Blue Shape */}
              <div className="absolute top-0 left-0 w-full flex justify-center z-10">
  <div className="relative w-[160px] h-[60px]">
    {/* blue shape */}
    <img
      src="/services-4.png"
      alt=""
      className="absolute inset-0 w-full h-full object-contain"
    />

    {/* dynamic icon */}
    <img
      src={item.icon}
      alt={item.title}
      className="absolute left-1/2 top-1/2 w-9 -translate-x-1/2 -translate-y-1/2"
    />
  </div>
</div>


              {/* Content */}
              <div className="pt-20 px-6 pb-8 text-center  border-black relative z-20">
                <h3 className="text-lg font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-sm opacity-80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
