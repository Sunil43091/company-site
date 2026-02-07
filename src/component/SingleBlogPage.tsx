import { Link } from "react-router-dom";
import { ArrowRight } from 'lucide-react';

const blog = [
{
slug: "business-website-security-2026",
tag: "Blog",
title: "How To Keep Your Business Website Secure In 2026",
description:"The digital threat landscape has changed dramatically. If your business is still relying on security advice from 2020...",
content: ` The digital threat landscape has changed dramatically. If your business is still relying on security advice from 2020, 
           your business is exposed. As we move through 2026, the rise of AI-driven cyberattacks means hackers no longer need to be coding experts.
           Automated bots now scan the web 24/7, searching for even the smallest vulnerability in your digital infrastructure.

            For modern businesses, the stakes have never been higher. A data breach doesn’t just result in financial loss from technical repairs—it 
            damages your brand reputation and creates serious GDPR compliance challenges.

            Here's how you can keep your digital doors locked and your business protected in 2026.

            Why Website Security Matters More Than Ever

            1. Customer data theft
            2. Financial loss
            3. Search engine penalties
            4. Website downtime
            5. Loss of customer trust

            1. Move Beyond Basic SSL (HTTPS)
            By now, everyone understands the importance of the padlock icon in the browser bar. An SSL certificate is essential—but in 2026, it is only the baseline.

            2. The “Plugin” Danger Zone
            Ensure you keep all plugins updated to avoid vulnerabilities.

            3. Move Beyond Basic SSL (HTTPS)
            By now, everyone understands the importance of the padlock icon in the browser bar. An SSL certificate is essential—but in 2026, it is only the baseline.

            4. The “Plugin” Danger Zone
            Ensure you keep all plugins updated to avoid vulnerabilities.
            `,
    img: "/blog-image/secure-website.png",

},
{
slug: "custom-web-application-development-php",
tag: "Blog",
title: "Custom Web Application Development with PHP",
description:"In today’s digital-first world, businesses need more than just a static website...",
content: ` In today’s digital-first world, businesses need more than just a static website...
           your business is exposed. As we move through 2026, the rise of AI-driven cyberattacks means hackers no longer need to be coding experts.
           Automated bots now scan the web 24/7, searching for even the smallest vulnerability in your digital infrastructure.

            For modern businesses, the stakes have never been higher. A data breach doesn’t just result in financial loss from technical repairs—it 
            damages your brand reputation and creates serious GDPR compliance challenges.

            Here's how you can keep your digital doors locked and your business protected in 2026.

            Why Website Security Matters More Than Ever

            1. Customer data theft
            2. Financial loss
            3. Search engine penalties
            4. Website downtime
            5. Loss of customer trust

            1. Move Beyond Basic SSL (HTTPS)
            By now, everyone understands the importance of the padlock icon in the browser bar. An SSL certificate is essential—but in 2026, it is only the baseline.

            2. The “Plugin” Danger Zone
            Ensure you keep all plugins updated to avoid vulnerabilities.

            3. Move Beyond Basic SSL (HTTPS)
            By now, everyone understands the importance of the padlock icon in the browser bar. An SSL certificate is essential—but in 2026, it is only the baseline.

            4. The “Plugin” Danger Zone
            Ensure you keep all plugins updated to avoid vulnerabilities.
            `,
    img: "/blog-image/secure-website.png",

},
];


export default function SingleBlogPage() {
  const slug = window.location.pathname.split("/").pop(); // simple slug detection
  const blogItem = blog.find((b) => b.slug === slug);
  if (!blogItem) return <p className="text-center mt-20">Blog not found</p>;
  const currentBlog = blog.find((b) => b.slug === slug); // matching blog

  if (!currentBlog) return <p>Blog not found!</p>;
  const recentPosts = blog.filter((b) => b.slug !== slug);

  return (
    <>
      <section style={{ borderRadius: "0 0 100px 100px" }} className="relative overflow-hidden bg-[url('https://plus.unsplash.com/premium_photo-1720744786849-a7412d24ffbf?q=80&w=1109&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat py-20">
        <div className="absolute inset-0 bg-black/60" style={{ borderRadius: "0 0 100px 100px" }} />
        <div className="max-w-6xl mx-auto px-4 relative z-10 text-center py-20">
           <h2 className="text-4xl font-bold text-white">{currentBlog.title}</h2>
           
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <Link to="/blogs" className="text-[var(--primary)] mb-6 inline-block">
          ← Back to Blogs
        </Link>
      </div>
      <div className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-6">
          <p className="text-sm text-gray-500 uppercase font-bold">
            {blogItem.tag}
          </p>
          <h1 className="text-2xl lg:text-3xl font-bold">{blogItem.title}</h1>
          <p className="text-gray-700 whitespace-pre-line">
            {blogItem.content}
          </p>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg shadow-sm">
            <h2 className="font-bold text-[var(--primary)] text-lg mb-4">Recent Posts</h2>
            <ul className="space-y-2">
              {recentPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="text-[var(--primary)] flex  gap-2"
                  >
                     <ArrowRight size={30} />
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
