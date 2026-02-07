
import AboutSection from "../component/AboutSection";
import Hero from "../component/Hero";
import Facilities from "../component/Facilities";
import ServicesSection from "../component/ServicesSection";
import BlogSection from "../component/BlogSection";
import ContactSection from "../component/ContactSection";
import Counter from "../component/Counter";
import InsuranceSolutions from "../component/InsuranceSolutions";
import FaqSection from "../component/FaqSection";
function Home() {
 

  return (
    <>
      <Hero />
      <ServicesSection/>
      <AboutSection />
      <Facilities />
      <InsuranceSolutions/>
      <BlogSection/>
      <FaqSection/>
      <ContactSection/>
      <Counter/>
    </>
  );
}

export default Home;
