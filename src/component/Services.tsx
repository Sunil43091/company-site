import { Clock, Users, Wifi, Paintbrush, Settings } from "lucide-react";

const features = [
  {
    icon: Clock,
    title: "web development",
    desc: "Our team of skilled Website Developers utilizes popular CMS platforms such as WordPress, Joomla, and Drupal for seamless website creation. We specialize in Ecommerce Development using Magento, Shopify, and OpenCart to provide robust online shopping solutions.",
  },
  {
    icon: Users,
    title: "Web Designing",
    desc: "Our creative Designers offer customizable and mobile-friendly website designs using HTML5, CSS3, and tools like Photoshop and Illustrator. We focus on creating responsive websites with Twitter Bootstrap, ensuring optimal viewing experiences across devices.",
  },
  {
    icon: Wifi,
    title: "Seo",
    desc: "Our Search Engine Optimization services enhance your website's visibility to search engines, increasing its accessibility to potential customers. By optimizing your site's content and structure, we help drive organic traffic and improve your online presence.",
  },
  {
    icon: Paintbrush,
    title: "React Native",
    desc: "We specialize in React Native, a JavaScript framework for building native mobile applications compatible with iOS and Android platforms. Leveraging the power of JavaScript, we develop high-performance mobile apps with seamless user experiences.",
  },
  {
    icon: Settings,
    title: "React JS",
    desc: "With React JS, a versatile JavaScript library, we design user interfaces for single-page applications. By creating reusable UI components, we elevate online experiences through innovative development techniques, ensuring efficiency and scalability.",
  },
   {
    icon: Settings,
    title: "App development",
    desc: "Our App Development services cater to tablets, smartphones, and various mobile devices, crafting tailored software solutions for diverse platforms. From conceptualization to deployment, we deliver functional and user-friendly applications that meet your specific requirements.",
  },
];


export default function Services() {
  return (
    <section className="relative section  md:py-24 pt-10 pb-10 bg-white overflow-hidden" data-aos="fade-up"
     data-aos-duration="3000">
      {/* Soft background shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight md:leading-[1.1]">
          Technologies
          <span className="text-[var(--primary)]"> We Work</span>
         
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-gray-600">
          We specialize in crafting stunning web and graphic designs, developing
          websites, optimizing for search engines (SEO), and excelling in
          Shopify and e-commerce solutions. With a wealth of experience as a web
          design and development company, we've consistently delivered inventive
          outcomes to numerous clients worldwide. Our process begins by
          thoroughly comprehending your requirements, followed by devising a
          strategic blueprint. We then present wireframes and mockups for your
          approval.
        </p>

        {/* Button */}
        <button className="mt-8 inline-flex items-center gap-2 bg-[var(--primary)] hover:bg-[var(--primary)] text-white px-6 py-3 rounded-md transition">
          About Us →
        </button>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-md transition text-left"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[var(--primary)] text-teal-600">
                <item.icon size={22} className="text-white" />
              </div>

              <h3 className="mt-6 text-2xl font-bold  text-gray-900">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
