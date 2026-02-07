

import { Camera ,SplinePointer ,CodeXml ,Eclipse ,Languages ,Rocket    } from 'lucide-react';

const tools = [
  {
    name: "Photoshop",
    icon: <Camera size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "Functional testing for Adobe Photoshop encompasses a comprehensive examination of all web page links, database connections, user input forms, and cookie functionality to ensure seamless operation.",
  },
  {
    name: "Adobe Illustrator",
    icon: <SplinePointer size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "Usability testing for Adobe Illustrator involves assessing the interaction between humans and the software, identifying any areas of weakness in this interaction, and implementing necessary improvements.",
  },
  {
    name: "Html",
    icon: <CodeXml size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "Web testing for HTML involves rigorous examination of the server-side interface, ensuring compatibility with various software, hardware, networks, and databases, and verifying proper communication functionality.",
  },
  {
    name: "CSS",
    icon: <Eclipse size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "CSS testing emphasizes the compatibility of a website across different browsers, including Internet Explorer, Firefox, Netscape Navigator, AOL, Safari, and Opera, with thorough testing on multiple versions of each.",
  },
  {
    name: "Scripting Language",
    icon: <Languages size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "Scripting language testing focuses on ensuring the web application can withstand heavy loads, encompassing tasks such as web load testing and stress testing to evaluate performance across different internet connection speeds.",
  },
  {
    name: "Bootstrap",
    icon: <Rocket size={50} className='text-center mx-auto text-[var(--primary)] mb-5 mt-2'/>,
    description:
      "Security testing for Bootstrap involves identifying and addressing vulnerabilities within the system to safeguard data and resources, ensuring the protection of sensitive information and mitigating potential threats effectively.",
  },
];

export default function WebDesign() {
  return (
    <>
      <section  className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1531545514256-b1400bc00f31?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat py-20">
        <div className="absolute inset-0 bg-black/60"  />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
          <h2 className="text-4xl font-bold text-white">OUR BEST WEB DESIGN</h2>
        </div>
      </section>
      <section className="bg-[#f6f9ff] py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          {/* Heading */}
          <h2 className="text-3xl font-semibold mb-4">
            Web/Graphic <span className="text-[var(--primary)]">Designing</span>
          </h2>

          <p className="max-w-3xl mx-auto text-gray-500 mb-14 leading-relaxed">
            At Web Perfection, we prioritize innovative ideas and concepts to
            craft truly distinctive websites. Each website we create boasts a
            unique design tailored to reflect its essence.
          </p>

          {/* Card Wrapper */}
          <div className="bg-[#eef4ff] rounded-2xl p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                "Website Mockup Design",
                "Custom Theme Design",
                "Facebook Page Design",
                "Landing Page",
                "Logo",
                "Brochure",
                "Flyer",
                "UI/UX Design",
                "Poster",
                "Advertisement Banner",
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl p-8 shadow-sm
                       hover:shadow-lg hover:-translate-y-1
                       transition-all duration-300"
                >
                  <div className="flex justify-center mb-5">
                    <div className="w-14 h-14 border border-blue-200 rounded-lg flex items-center justify-center text-blue-600">
                      {/* icon placeholder */}
                      <span className="text-xl">⬜</span>
                    </div>
                  </div>

                  <h4 className="font-medium text-gray-800 text-sm">{item}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


       <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Web Design <span className="text-[var(--primary)]">Includes</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition"
          >
            {tool.icon}
            <h3 className="font-semibold text-xl mb-2">{tool.name}</h3>
            <p className="text-gray-600 text-sm">{tool.description}</p>
          </div>
        ))}
      </div>
    </section>
    </>
  );
}
