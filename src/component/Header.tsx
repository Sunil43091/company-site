import { useState } from "react";
import {
  TextAlignJustify,
  X,
  // ChevronRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const mobileMenu = [
    { label: "Home", href: "/" },
    { label: "Pages", href: "/pages" },
    { label: "Services", href: "/services" },
    { label: "Project", href: "/projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact Us", href: "/contact" },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      {/* ================= DESKTOP HEADER ================= */}
      <header className="absolute top-0 left-0 w-full z-40 hidden md:block bg-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/">
            <img src="/logo.png" alt="Logo" className="w-32" />
          </NavLink>

          {/* Desktop Menu */}
          <nav className="flex space-x-8 text-black text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/service"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/career"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              Career
            </NavLink>
            <NavLink
              to="/blogs"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "text-[var(--primary)] font-bold" : "text-black"
              }
            >
              Contact Us
            </NavLink>
          </nav>
        </div>
      </header>
      {/* ================= MOBILE HEADER ================= */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white shadow md:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <a href="/" className="text-white font-bold text-xl">
            <img src="/logo.png" alt="Logo" className="w-32" />
          </a>
          <button onClick={() => setMenuOpen(true)}>
            <TextAlignJustify size={28} />
          </button>
        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 md:hidden ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* ================= MOBILE DRAWER ================= */}
      <aside
        className={`fixed top-0 left-0 h-full w-[85%] max-w-sm bg-[var(--primary)] z-50
        transform transition-transform duration-300 ease-in-out md:hidden
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5">
          <a href="/" className="text-white font-bold text-xl">
            <img src="/logowhite.png" alt="Logo" className="w-20" />
          </a>
          <button onClick={() => setMenuOpen(false)}>
            <X size={28} className="text-white" />
          </button>
        </div>

        {/* Drawer Menu */}
        <nav className="px-6 space-y-5 text-white font-medium">
          {mobileMenu.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-1"
            >
              <span>{item.label}</span>
              {/* <ChevronRight className="border rounded p-1" /> */}
            </a>
          ))}
        </nav>

        {/* Contact Info */}
        <div className="px-6 mt-10 text-white space-y-3">
          <h3 className="text-xl font-semibold">Contact Us</h3>

          <p className="flex items-center gap-3 text-sm">
            <Phone size={16} /> +57 9954 6476
          </p>
          <p className="flex items-center gap-3 text-sm">
            <Mail size={16} /> hello@exdos.com
          </p>
          <p className="flex items-center gap-3 text-sm">
            <MapPin size={16} /> Bheamara, Kushtia
          </p>
        </div>

        {/* Social */}
        <div className="px-6 mt-8 text-white">
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-3">
            {["f", "t", "in", "ig"].map((s) => (
              <div
                key={s}
                className="w-10 h-10 border rounded-full flex items-center justify-center"
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
