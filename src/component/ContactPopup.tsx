import { useEffect, useState } from "react";
import { Phone,Mail  } from 'lucide-react';

function ContactPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setOpen(true); // page load ke baad open
    }, 1000); // 1 sec delay
  }, []);

  if (!open) return null;

  return (
   <div className="fixed bottom-6 right-6 z-[9999] w-[320px] rounded-xl bg-white shadow-2xl border border-gray-100" data-aos="fade-up" data-aos-duration="800">
  
  {/* Close Button */}
  <button
    onClick={() => setOpen(false)}
    className="absolute -top-3 -right-3 h-8 w-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center hover:bg-[var(--primary)] transition"
  >
    ✕
  </button>

  {/* Header */}
  <div className="px-6 pt-6 text-center">
    <h2 className="text-xl font-semibold tracking-wide text-gray-900">
      SEND AN EMAIL
    </h2>
  </div>

  {/* Content */}
  <div className="px-6 py-5 space-y-3 text-sm text-gray-600">

    <div className="flex items-center gap-3">
      <Mail size={25} className="text-white bg-[var(--primary)] rounded-full p-1"/>
      <span className="text-[var(--primary)]">info@webperfection.co.in</span>
    </div>

    <div className="flex items-center gap-3">
      <Mail size={25}  className="text-white bg-[var(--primary)] rounded-full p-1"/>
      <span className="text-[var(--primary)]">hrwebperfection@gmail.com</span>
    </div>

    <div className="flex items-center gap-3">
      <Phone size={25} className="text-white bg-[var(--primary)] rounded-full p-1"/>
      <span className="text-[var(--primary)]">+9172-4605800</span>
    </div>
  </div>

  {/* CTA Button */}
  <div className="px-6 pb-6">
    <a
      href="/contact"
      className="block w-full rounded-lg bg-[var(--primary)] py-3 text-center text-sm font-semibold text-white hover:bg-[var(--primary)] transition"
    >
      USE THE CONTACT FORM
    </a>
  </div>
</div>

  );
}

export default ContactPopup;
