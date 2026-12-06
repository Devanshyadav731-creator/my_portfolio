"use client";

import { useEffect, useRef, useState } from "react";

const technologyLabels = ["Python", "C++", "AI / ML", "GitHub"];

export function HeroAtmosphere() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsActive(Boolean(entry?.isIntersecting)),
      { rootMargin: "100px 0px" }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-atmosphere pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      data-active={isActive}
    >
      <div className="hero-aurora" />
      <div className="hero-orbit-system">
        <div className="hero-orbit-ring" />
        {technologyLabels.map((label, index) => {
          const animationDelay = `${index * -9}s`;
          return (
            <span
              key={label}
              className="hero-orbit-satellite"
              data-orbit-index={index}
              style={{ animationDelay }}
            >
              <span
                className="hero-orbit-label"
                style={{ animationDelay }}
              >
                {label}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
