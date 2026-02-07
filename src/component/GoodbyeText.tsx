import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GoodbyeText: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current || !textRef.current) return;

    const text = textRef.current;
    const chars = text.textContent?.split("") || [];

    // Clear original text
    text.textContent = "";

    // Wrap each character in a span
    const spans = chars.map((char) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.display = "inline-block";
      text.appendChild(span);
      return span;
    });

    // Scroll animation for the whole text wrapper
    const scrollTween = gsap.to(text, {
      xPercent: -100,
      ease: "none",
      scrollTrigger: {
        trigger: wrapperRef.current,
        pin: true,
        end: "+=3000px",
        scrub: true,
      },
    });

    // Animate each character individually
    spans.forEach((char) => {
      gsap.from(char, {
        y: "random([-100,100])",
        rotation: "random(-20,20)",
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: char,
          containerAnimation: scrollTween,
          start: "left 90%",
          end: "left 20%",
          scrub: 1,
        },
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section className="Goodbye" ref={wrapperRef}>
      <div className="container">
        <h3 ref={textRef} className="Goodbye__text heading-xl">
        The Pinnacle Customer Support Solution
        </h3>
      </div>
    </section>
  );
};

export default GoodbyeText;
