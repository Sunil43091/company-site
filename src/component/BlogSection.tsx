import { BlogCard } from "./BlogCard";

export default function BlogSection() {
  return (
    <section className="md:py-20 mt-9 bg-white">
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight md:leading-[1.1]">
          Our
          <span className="text-[var(--primary)]"> Blog</span>
        </h2>
        <p className="mt-6 max-w-3xl mx-auto text-gray-600">
          All about the technology in our latest articles.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <BlogCard
          image="/blog-image/secure-website.png"
          tags={["DESIGN", "DEVELOPMENT"]}
          date="January 7, 2026"
          title="How to Keep Your Business Website Secure in 2026"
        />

        <BlogCard
          image="/blog-image/php-dev.png"
          tags={["DESIGN", "DEVELOPMENT"]}
          date="December 22, 2025"
          title="Custom Web Application Development with PHP"
        />

        <BlogCard
          image="/blog-image/nano-banana.png"
          tags={["DEVELOPMENT"]}
          date="November 20, 2025"
          title="Nano Banana in the Digital Era of Automation and AI"
        />
        <BlogCard
          image="/blog-image/ecommerce-blog.png"
          tags={["DESIGN", "DEVELOPMENT"]}
          date="October 28, 2025"
          title="The Importance of Responsive Web Design in E-Commerce Businesses"
        />

        <BlogCard
          image="/blog-image/E-commerce.png"
          tags={["DESIGN", "DEVELOPMENT"]}
          date="September 23, 2025"
          title="E-commerce Website Development with Shopify"
        />

        <BlogCard
          image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          tags={["DEVELOPMENT"]}
          date="August 21, 2025"
          title="How to Build Your Own AI Agent"
        />
      </div>
    </section>
  );
}
