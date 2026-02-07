import { Routes, Route } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Header from "./component/Header";
import Footer from "./component/Footer";
import { Palette, Paintbrush } from "lucide-react";
import ThemeSwitcher from "./component/ThemeSwitcher";
import AOS from "aos";
import "aos/dist/aos.css";
import Loader from "./component/Loader";
import SingleBlogPage from "./component/SingleBlogPage";
import ContactPopup from "./component/ContactPopup";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Career from "./pages/Career";
import ServicesSection from "./pages/Service";
import WebDesign from "./pages/WebDesign";
import ScrollToTop from "./component/ScrollToTop";
import MovingDots from "./component/MovingDots";
import MouseFollower from "./component/MouseFollower";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const [loading, setLoading] = useState(true);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);

  /* Loader */
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  /* Outside click close */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };

    if (themeOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [themeOpen]);

  if (loading) return <Loader />;
  return (
    <>
      {/* 🎨 Theme Toggle Button */}
      <button
        onClick={() => setThemeOpen(!themeOpen)}
        className="fixed bottom-20 right-8 z-50
        bg-[var(--primary)] text-white p-3 rounded-full shadow-lg
        focus:outline-none focus:ring-0"
      >
        {themeOpen ? <Paintbrush size={20} /> : <Palette size={20} />}
      </button>

      {/* 🎯 Theme Switcher Panel */}
      <div
        ref={themeRef}
        className={`fixed bottom-10 right-0 z-50
   p-3 rounded-xl shadow-xl
  transition-all duration-300 ease-out
  ${
    themeOpen
      ? "opacity-100 scale-100 translate-x-0"
      : "opacity-0 scale-95 translate-x-6 pointer-events-none"
  }`}
      >
        <ThemeSwitcher />
      </div>
      <MovingDots />
      <MouseFollower />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<ServicesSection />} />
        <Route path="/career" element={<Career />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services/web-design" element={<WebDesign />} />
        <Route path="/blogs/:slug" element={<SingleBlogPage />} />
      </Routes>
      <Footer />
      <ContactPopup />
      <ScrollToTop />
    </>
  );
}

export default App;
