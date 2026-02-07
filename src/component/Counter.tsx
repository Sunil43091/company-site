import { useEffect, useState } from "react";

export default function Counter() {
  const stats = [
    { value: "1600+", label: "Happy Clients" },
    { value: "7K+", label: "Successful Projects" },
    { value: "50+", label: "Expert Member" },
    { value: "11+", label: "Years of Experience" },
  ];

  return (
    <section
      className="relative h-[420px] bg-cover bg-center"
      style={{ backgroundImage: "url('/Fotolia_95381323_Subscription-1.jpg')",backgroundAttachment: 'fixed' }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-slate-900/60"></div>

      {/* content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 h-full flex flex-col justify-center text-white">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-white text-4xl">✔</span>
        <h2 className="text-2xl md:text-4xl font-bold leading-tight md:leading-tight">
            <span className="text-white">Doing the right thing,</span>
            <br />
            at the right time.
          </h2>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
          {stats.map((item) => (
            <CounterItem key={item.label} value={item.value} label={item.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* 🔢 Counter component */
function CounterItem({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Extract numeric value
    let numericValue = parseFloat(value.replace(/[^0-9.]/g, ""));
    if (value.toUpperCase().includes("K")) numericValue *= 1000; // handle K

    if (isNaN(numericValue)) return;

    let start = 0;
    const duration = 2000; // animation duration in ms
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  // Get suffix like + or K+ for display
  const suffix = value.replace(/[0-9]/g, "");

  return (
    <div className="text-center" data-aos="fade-up"
     data-aos-duration="3000">
      <h3 className="text-2xl md:text-4xl font-bold">
        {count.toLocaleString()}
        {suffix}
      </h3>
      <p className="text-md opacity-100 text-white mt-3">{label}</p>
    </div>
  );
}
