type ServiceCardProps = {
  title: string;
  desc: string;
  image: string;
  icon: React.ReactNode;
};

export function ServiceCard({
  title,
  desc,
  image,
  icon,
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden border border-gray-200 bg-white p-10 text-center transition-all duration-500">

      {/* Hover image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Content */}
      <div className="relative z-10">
        <div className="text-4xl mb-4 text-purple-500 group-hover:text-cyan-400 transition">
          {icon}
        </div>

        <h3 className="text-xl font-semibold mb-3 group-hover:text-white transition">
          {title}
        </h3>

        <p className="text-gray-500 group-hover:text-gray-200 text-sm leading-relaxed transition">
          {desc}
        </p>
      </div>
    </div>
  );
}
