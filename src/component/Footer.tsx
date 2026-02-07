import { Facebook, Twitter, Youtube, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white">
      {/* TOP FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div>
            <div className="text-white font-bold text-xl">
              <a href="/">
                <img src="/logowhite.png" alt="" className="w-32" />
              </a>
            </div>
            <p className="mt-4 text-teal-100 max-w-xs leading-relaxed">
              Discover a workspace designed to inspire focus, collaboration, and
              creativity.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-teal-100">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/service">Services</a></li>
              <li><a href="/pricing">Career</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* IMPORTANT LINKS */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Important Links</h4>
            <ul className="space-y-2 text-teal-100">
              <li>Terms and Conditions</li>
              <li>Legal</li>
              <li>Business</li>
              <li>Partners</li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Let’s Connect!</h4>
            <p className="text-teal-100 mb-6 max-w-xs">
              Connect with entrepreneurs, build your network, make great
              business.
            </p>

            <div className="flex gap-3">
              <span className="p-2 cursor-pointer bg-[var(--primary)] rounded">
                <Facebook size={18} />
              </span>
              <span className="p-2 cursor-pointer bg-[var(--primary)] rounded">
                <Twitter size={18} />
              </span>
              <span className="p-2 cursor-pointer bg-[var(--primary)] rounded">
                <Youtube size={18} />
              </span>
              <span className="p-2 cursor-pointer bg-[var(--primary)] rounded">
                <Linkedin size={18} />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-teal-500">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between text-sm text-teal-100">
          <span>Copyright © 2026 Co-Working Space</span>
          <span>Powered by Co-Working Space</span>
        </div>
      </div>
    </footer>
  );
}
