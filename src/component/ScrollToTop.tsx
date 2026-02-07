// ScrollToTop.jsx
import { useState, useEffect } from "react";
import { MoveDown } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledDown(window.scrollY > 0); // true if not at top
      setVisible(window.scrollY > 300); // show button after 300px scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 w-10 h-10 rounded-full bg-[var(--primary)] text-white shadow-lg hover:bg-[var(--primary)] transition-transform duration-500 ${
        scrolledDown ? "rotate-180" : "rotate-0"
      }`}
      style={{ display: visible || scrolledDown ? "flex" : "none", justifyContent: "center", alignItems: "center" }}
    >
      <MoveDown size={20} />
    </button>
  );
}
