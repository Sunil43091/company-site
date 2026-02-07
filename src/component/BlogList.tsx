import { useState } from "react";
import { Link } from "react-router-dom";

const blog = [
  {
    tag: "Blog",
    title: "How to Keep Your Business Website Secure in 2026",
    description:
      "The digital threat landscape has evolved dramatically. If your business is still.....",
    slug: "business-website-security-2026",
    img: "./blog-image/secure-website.png",
  },
  {
    tag: "Blog",
    title: "Custom Web Application Development with PHP",
    description:
      "In today’s digital-first world, businesses need more than just a static website.....",
    slug: "custom-web-application-development-php",
    img: "./blog-image/php-dev.png",
  },
  {
    tag: "Blog",
    title: "MERN Stack Development Services Guide",
    slug: "mern-stack-development",
    description:
      "MERN is one of the most popular technology stacks today, widely adopted.....",
    img: "./blog-image/MERN-Stack.png",
  },
  {
    tag: "Blog",
    title: "The Importance of Responsive Web Design in E-Commerce Businesses",
    slug: "importance-of-responsive-web-design-in-ecommerce",
    description:
      "In today’s digital marketplace, e-commerce success depends heavily....",
    img: "./blog-image/ecommerce-online.png",
  },
  {
    tag: "Blog",
    title: "E-commerce Website Development with Shopify",
    slug: "e-commerce-website-development-with-shopify",
    description:
      "In today’s digital-first world, having a powerful e-commerce website is no longer optional....",
    img: "./blog-image/E-commerce.png",
  },
  {
    tag: "Blog",
    title: "How to Build Your Own AI Agent",
    slug: "ai-agent",
    description:
      "Artificial Intelligence is advancing at lightning speed, and one of the most....",
    img: "./blog-image/ai-agent.png",
  },
  {
    tag: "Blog",
    title: "Transforming the Future of Web with AI",
    slug: "ai-technology",
    description:
      "Artificial Intelligence (AI) is no longer just a futuristic concept....",
    img: "./blog-image/ai-blog.png",
  },
  // Add more blogs here
];

export default function BlogList() {
  const [visible, setVisible] = useState(6); // Initially 6 blogs show

  const loadMore = () => {
    setVisible((prev) => prev + 6); // Next 6 blogs on click
  };

  return (
    <>
      <section
        style={{ borderRadius: "0 0 100px 100px" }}
        className="relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=1170&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat py-16"
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
          <h2 className="text-4xl font-bold text-white">Blog</h2>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blog.slice(0, visible).map((item, index) => (
            <Link key={index} to={`/blogs/${item.slug}`} className="group">
              <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition h-full">
                {/* Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />

                {/* Content */}
                <div className="p-6">
                  {/* Category */}
                  <p className="text-sm font-semibold uppercase text-[var(--primary)] mb-2">
                    {item.tag}
                  </p>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900  transition mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Load More */}
        {visible < blog.length && (
          <div className="text-center mt-10">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-[var(--primary)]  text-white font-semibold rounded-lg hover:bg-[var(--primary)]  transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </>
  );
}
