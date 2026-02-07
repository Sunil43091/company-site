type BlogCardProps = {
  image: string;
  tags: string[];
  date: string;
  title: string;
};

export function BlogCard({
  image,
  tags,
  date,
  title,
}: BlogCardProps) {
  return (
   <>
   <a
   data-aos="zoom-in"
      href="/blogs">
     <div className="border border-gray-200 bg-white overflow-hidden group h-full
                transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt=""
          className="w-full h-80 object-cover"
        />

        {/* Tags */}
        <div className="absolute bottom-0 left-0 flex gap-2 p-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-[var(--primary)] text-white text-xs font-medium px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm text-[var(--primary)] mb-3">
          _ {date}
        </p>

        <h3 className="text-xl font-bold mb-4 group-hover:text-[var(--primary)] transition">
          {title}
        </h3>

        <a
          href="/blogs"
          className="inline-flex items-center gap-2 text-[var(--primary)] font-semibold text-sm"
        >
          LEARN MORE →
        </a>
      </div>
    </div>
   </a>
   </>
  );
}
