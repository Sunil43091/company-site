
import { ServiceCard } from "./ServiceCard";
import { SiReact  } from "react-icons/si";
import { TbUxCircle } from "react-icons/tb";
import { CgWebsite } from "react-icons/cg";
import { FaAppStoreIos } from "react-icons/fa";
import { SiJirasoftware } from "react-icons/si";
import { TbSeo } from "react-icons/tb";


export default function ServicesSection() {
  return (
    <section className="md:py-20 pb-12 mt-9 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14" data-aos="zoom-in-down" data-aos-duration="1000">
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
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-aos="fade-up"
           data-aos-anchor-placement="top-bottom">
          <ServiceCard
            title="UI/UX Design"
            desc="Beginning with a comprehensive understanding of your requirements, we meticulously craft a planning template, followed by the creation of wireframes and mockups tailored to your needs."
            image="/blog-image/ui.png"
            icon={<TbUxCircle size={60} className='text-center mx-auto' />}

          />

          <ServiceCard
            title="Web Development"
            desc="Utilizing skilled Website Developers, we specialize in popular CMS platforms (WordPress, Joomla, Drupal) and excel in Ecommerce Development with Magento, Shopify, Opencart."
            image="/blog-image/four.png"
            icon={<CgWebsite size={60} className='text-center mx-auto' />}
          />

          <ServiceCard
            title="App Development"
            desc="Our adept developers excel in mobile app creation, leveraging expertise in CMS and Ecommerce to deliver top-tier functionality and user experience."
            image="/blog-image/medium-shot-woman-working-laptop.png"
            icon={<FaAppStoreIos size={60} className='text-center mx-auto' />}
          />
            <ServiceCard
            title="Software Testing"
            desc="Our quality assurance and control services are performed by the same team of expert testers who helped deliver more than 300 bug-free, high-quality wesites to global clients."
            image="/blog-image/ai-agent.png"
            icon={<SiJirasoftware size={60} className='text-center mx-auto' />}

          />

          <ServiceCard
            title="SEO"
            desc="We enhance your website's visibility on search engines through strategic SEO techniques, attracting organic traffic and expanding your customer base."
            image="/blog-image/top-view-unrecognizable-hacker-performing-cyberattack-night.png"
            icon={<TbSeo  size={60} className='text-center mx-auto' />}
          />

          <ServiceCard
            title="React Development"
            desc="Our adept developers excel in mobile app creation, leveraging expertise in CMS and Ecommerce to deliver top-tier functionality and user experience."
            image="/blog-image/MERN-Stack.png"
            icon={<SiReact size={40}  className='text-center mx-auto'/>}
          />
        </div>
      </div>
    </section>
  );
}
