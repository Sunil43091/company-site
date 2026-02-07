import { useState } from "react";

const faqs = [
  {
    question: "What makes Web Perfection Technology stand out in the industry?",
    answer:
      "Web Perfection Technology stands out through innovative solutions, attention to detail, and a strong commitment to delivering high-quality digital products that help businesses grow online.",
  },
  {
    question:
      "In which countries does Web Perfection Technology provide services?",
    answer:
      "We work with clients across the globe, including India, the United States, the United Kingdom, Australia, and other international markets.",
  },
  {
    question: "Which industries does Web Perfection Technology serve?",
    answer:
      "We provide digital solutions for a wide range of industries such as IT, eCommerce, healthcare, education, startups, and corporate businesses.",
  },
  {
    question:
      "What services and expertise does Web Perfection Technology offer?",
    answer:
      "Our expertise includes website design and development, React and modern frontend frameworks, UI/UX design, backend development, and complete digital solutions tailored to client needs.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div data-aos="fade-right"   data-aos-easing="linear"  data-aos-duration="1500">
          <img
            src="/h1-faq.jpg"
            alt="FAQ"
            className="rounded-2xl w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div data-aos="fade-down"
     data-aos-easing="linear"
     data-aos-duration="1500">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight md:leading-[1.1] mb-12">
            Frequently asked <span>questions</span>
          </h2>

          <p className="text-gray-600 mb-8">
            There are questions that you might ask about our pricing plans and
            services. Contact us for more information.
          </p>

          {/* Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;

              return (
                <div
                  key={index}
                  className="border-b pb-4 cursor-pointer"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                >
                  {/* Question */}
                  <div className="flex justify-between items-center">
                    <h3
                      className={`font-semibold transition-colors duration-300 ${
                        isOpen ? "text-[var(--primary)]" : "text-gray-800"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}. {faq.question}
                    </h3>

                    {/* Icon rotation */}
                    <span
                      className={`text-xl transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                      <img src="/down-arrow.png" alt="" className="w-6" />
                    </span>
                  </div>

                  {/* Animated Answer */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100 mt-3"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
