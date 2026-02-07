import { useState } from "react";

const colorPairs = [
  ["#3b82f6", "#1e40af"], // blue shades
  ["#60a5fa", "#1e3a8a"],
  ["#22c55e", "#166534"], // green shades
  ["#ef4444", "#991b1b"], // red shades
  ["#ec4899", "#9d174d"], // pink shades
  ["#f97316", "#9a3412"], // orange shades
  ["#8b5cf6", "#4c1d95"], // purple shades
  ["#facc15", "#a16207"], // yellow/orange
  ["#14b8a6", "#0f766e"], // teal shades
  ["#38bdf8", "#0c4a6e"], // cyan/sky
];

export default function ThemeSwitcher() {
  const [activeIndex, setActiveIndex] = useState(0);

  const changeColor = (pair: string[]) => {
    // Use first color as primary
    document.documentElement.style.setProperty("--primary", pair[0]);
    // Optional: second color for secondary accent
    document.documentElement.style.setProperty("--secondary", pair[1]);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-col fixed bottom-10 right-0 rounded z-50">
        {colorPairs.map((pair, index) => (
          <button
            key={index}
            onClick={() => {
              setActiveIndex(index);
              changeColor(pair);
            }}
            className={`flex items-center gap-1.5 p-1 rounded-md border-2 ${
              activeIndex === index ? "border-white" : "border-transparent"
            }`}
          >
            <span
              className="w-5 h-5 rounded-full"
              style={{ backgroundColor: pair[0] }}
            />
            <span
              className="w-5 h-5 rounded-full"
              style={{ backgroundColor: pair[1] }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
