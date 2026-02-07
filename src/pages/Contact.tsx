import { PhoneOutgoing ,Mails,MapPinned  } from 'lucide-react';

export default function Contact() {
  return (
    <>
     <section style={{ borderRadius: "0 0 100px 100px" }} className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1520923642038-b4259acecbd7?q=80&w=1119&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat py-20">
        <div className="absolute inset-0 bg-black/60" style={{ borderRadius: "0 0 100px 100px" }} />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
          <h2 className="text-4xl font-bold text-white">Contact Us</h2>
        </div>
      </section>
  
    <section className="bg-white py-20" data-aos="fade-up"
     data-aos-duration="3000">
      <div className="max-w-7xl mx-auto px-6">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* MAP */}
          <div className="w-full h-[420px] rounded-xl overflow-hidden">
            <iframe
              title="Google Map"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.453223355191!2d76.68295921199174!3d30.705656686833326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fefaabc951b33%3A0x3e30d6a97bb07ea4!2sWeb%20Perfection%20Technology!5e0!3m2!1sen!2sin!4v1767961209187!5m2!1sen!2sin"
            />
          </div>

          {/* FORM */}
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest text-white  bg-[var(--primary)] px-3 py-1 rounded-full mb-4">
              CONTACT US
            </span>

            <h2 className="text-3xl font-semibold mb-4">
              Your Success Starts with a Conversation
            </h2>

            <p className="text-gray-600 mb-8">
              We believe that informed clients make better financial decisions.
            </p>

            <form className="space-y-4">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name*" className="input" />
                <input type="text" placeholder="Last Name*" className="input" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="email" placeholder="Email Address*" className="input" />
                <input type="tel" placeholder="Phone Number*" className="input" />
              </div>

              <input type="text" placeholder="Subject*" className="input" />

              <textarea
                rows={4}
                placeholder="How can we help you?"
                className="input resize-none"
              />

              <button
                type="submit"
                className="bg-[var(--primary)] text-white px-6 py-3 rounded-md  hover:bg-[#6a901b] transition"
              >
                SEND NOW
              </button>
            </form>
          </div>
        </div>

        {/* BOTTOM CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <PhoneOutgoing/>, title: "Call Us Today", text: ["+00 123 456 789", "+00 987 654 321"] },
            { icon: <Mails />, title: "Mail Information", text: ["info@finazze.com", "support@finazze.com"] },
            { icon: <MapPinned />, title: "Our Location", text: ["8708 Technology Forest Pl Suite 125-G"] },
          ].map((item, i) => (
            <div key={i} className="bg-[#f3f6f8] p-6 rounded-xl flex gap-4">
              <div className="w-12 h-12 bg-[var(--primary)] text-white rounded-lg flex items-center justify-center">
                {item.icon}
              </div>
              <div>
                <h4 className="font-semibold">{item.title}</h4>
                {item.text.map((t, idx) => (
                  <p key={idx} className="text-sm text-gray-600">{t}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
      </>
  );
}
