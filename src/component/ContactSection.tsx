import { FaPhone } from "react-icons/fa6";
import { IoMdMailUnread } from "react-icons/io";

export default function ContactSection() {
  return (
    <>
      <section className="md:py-20 pb-12  mt-9 bg-white" data-aos="fade-up"
     data-aos-duration="3000">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          {/* LEFT – FORM */}
          <div>
            <h3 className="text-2xl font-semibold mb-2">Let’s Get to Know You</h3>
            <div className="w-16 h-[2px] bg-[var(--primary)] mb-6" />

            <p className="text-gray-600 leading-relaxed mb-10">
              We are delighted to discover that our service has achieved
              significant success, proving to be highly lucrative for numerous
              individuals and businesses alike.
            </p>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Full Name*"
                className="w-full bg-gray-100 px-6 py-4 outline-none"
              />

              <input
                type="email"
                placeholder="Email*"
                className="w-full bg-gray-100 px-6 py-4 outline-none"
              />

              <input
                type="text"
                placeholder="Subject*"
                className="w-full bg-gray-100 px-6 py-4 outline-none"
              />

              <textarea
                placeholder="Message*"
                rows={5}
                className="w-full bg-gray-100 px-6 py-4 outline-none resize-none"
              />

              <button className="mt-10 bg-[var(--primary)] hover:bg-teal-700 text-white px-6 py-3 rounded-md inline-flex items-center gap-2">
                SUBMIT NOW
              </button>
            </form>
          </div>

          {/* RIGHT – INFO */}
          <div>
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <div className="w-16 h-[2px] bg-[var(--primary)] mb-6" />

            <p className="text-gray-600 mb-4">
              Cyber cube, C 201-202 B, Phase 8B, Industrial Area, Sector 74,
              Sahibzada Ajit Singh Nagar, Punjab 160055
            </p>

            <div className="space-y-3 mb-10 text-gray-700">
              <p className="flex items-center gap-3">
                <IoMdMailUnread size={25} className="text-[var(--primary)]" /> hrwebperfection@gmail.com
              </p>
              <p className="flex items-center gap-3"><FaPhone size={20} className="text-[var(--primary)]" /> 0172 460 5800</p>
            </div>

            <h3 className="text-xl font-semibold mb-2">Map</h3>
            <div className="w-16 h-[2px] bg-gray-200 mb-6" />

            <iframe
              className="w-full h-64 border"
              loading="lazy"
              src="https://www.google.com/maps?q=Liverpool&output=embed"
            />
          </div>
        </div>
      </section>
    </>
  );
}
