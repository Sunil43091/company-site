// ServicesSection.jsx

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ServicesSection from "../component/ServicesSection";

const services = [
  {
    id: "01",
    title: "UI/UX Design",
    slug: "web-design",
    description:
      "Beginning with a comprehensive understanding of your requirements, we meticulously craft a planning template, followed by the creation of wireframes and mockups tailored to your needs.",
  },
  {
    id: "02",
    title: "Web Development",
    slug: "web-development",
    description:
      "Utilizing skilled Website Developers, we specialize in popular CMS platforms (WordPress, Joomla, Drupal) and excel in Ecommerce Development with Magento, Shopify, Opencart.",
  },
  {
    id: "03",
    title: "App Development",
    slug: "app-development",
    description:
      "Our adept developers excel in mobile app creation, leveraging expertise in CMS and Ecommerce to deliver top-tier functionality and user experience.",
  },
  {
    id: "04",
    slug: "software-testing",
    title: "Software Testing",
    description:
      "Our quality assurance and control services are performed by the same team of expert testers who helped deliver more than 300 bug-free, high-quality websites to global clients.",
  },
  {
    id: "05",
    slug: "seo",
    title: "SEO",
    description:
      "We enhance your website's visibility on search engines through strategic SEO techniques, attracting organic traffic and expanding your customer base.",
  },
];

const ServicesPage = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1560264280-88b68371db39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat py-20">
        <div className="absolute inset-0 bg-black/60" />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
          <h2 className="text-4xl font-bold text-white">OUR SERVICES</h2>
        </div>
      </section>
      <section className="bg-[#14b8a640] text-black py-16 px-8 md:px-20 flex flex-col md:flex-row gap-10 relative">
        <div
          style={{
            backgroundImage: "url('/bg-footer1.png')",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: 1,
            zIndex: -1,
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="md:w-2/3 flex flex-col gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="flex flex-col md:flex-row justify-between border-b border-gray-700 py-4 items-center"
              >
                <div>
                  <span className="text-[var(--primary)] font-bold pb-5 block">
                    {service.id}
                  </span>
                  <h3 className="text-xl font-semibold pb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-900 text-md">{service.description}</p>
                </div>

                {/* ✅ Link using slug */}
                <Link to={`/services/${service.slug}`}>
                  <ArrowRight
                    size={20}
                    className="text-[var(--primary)] cursor-pointer hover:text-[var(--primary)] transition"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection/>
    </>
  );
};

export default ServicesPage;
